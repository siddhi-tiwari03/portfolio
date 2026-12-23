/*
  Draws hanging cloths with WebGL: a fine grid per cloth, folded by the wind in
  the vertex shader and lit by the angle of each fold.
  Returns null where WebGL isn't available.
*/

const COLUMNS = 36
const ROWS = 24

const VERTEX = `
attribute vec2 p;            // 0..1 across, 0..1 down
uniform vec2 screen;
uniform vec4 box;            // left, width, height, sag of the top edge
uniform vec2 pegs;           // height of the line at the left and right corner
uniform vec4 pose;           // swing, bend, billow, how deep the folds are
uniform vec2 clock;          // time, a different number per cloth
uniform vec2 shift;          // moves the shadow off the cloth
varying vec2 at;
varying float light;

vec3 cloth(vec2 q) {
  float u = q.x, v = q.y;
  float deep = pose.w * box.y * (0.008 + 0.042 * v);
  float z = deep * sin(u * 8.5 + clock.y + clock.x * 1.5 - v * 1.7)
          + deep * 0.55 * sin(u * 16.0 + clock.y * 2.3 - clock.x * 2.1 + v * 2.6)
          + deep * 0.5 * sin(v * 5.0 - clock.x * 2.4 + clock.y);
  float lean = pose.x * v + pose.y * v * v;
  float x = box.x + u * box.y + lean * box.z;
  float y = mix(pegs.x, pegs.y, u) + box.w * sin(3.14159 * u) * (1.0 - 0.7 * v)
          + v * box.z * (1.0 - 0.45 * lean * lean);
  z += pose.z * v * v * box.z;
  y -= abs(pose.z) * v * v * box.z * 0.2;
  return vec3(x, y, z);
}

void main() {
  vec3 here = cloth(p);
  vec3 across = cloth(p + vec2(0.012, 0.0)) - here;
  vec3 down = cloth(p + vec2(0.0, 0.012)) - here;
  vec3 facing = normalize(cross(across, down));
  vec3 sun = normalize(vec3(-0.62, -0.42, 0.8));
  light = dot(facing, sun) / sun.z;
  at = p;
  vec2 eye = vec2(screen.x * 0.5, screen.y * 0.4);
  vec2 seen = eye + (here.xy - eye) * (1500.0 / (1500.0 - here.z)) + shift;
  gl_Position = vec4(seen.x / screen.x * 2.0 - 1.0, 1.0 - seen.y / screen.y * 2.0, 0.0, 1.0);
}`

const FRAGMENT = `
precision mediump float;
uniform sampler2D picture;
uniform float shadow;
varying vec2 at;
varying float light;

void main() {
  if (shadow > 0.0) {
    vec2 edge = smoothstep(vec2(0.0), vec2(0.12, 0.1), at) * smoothstep(vec2(0.0), vec2(0.12, 0.16), 1.0 - at);
    gl_FragColor = vec4(0.05, 0.03, 0.16, 1.0) * edge.x * edge.y * shadow;
    return;
  }
  vec4 color = texture2D(picture, at);
  float bright = clamp((light - 0.55) / 0.5, 0.0, 1.0);
  vec3 tone = mix(vec3(0.66, 0.65, 0.82), vec3(1.0), bright) + max(0.0, light - 1.05) * 0.12;
  gl_FragColor = vec4(min(color.rgb * tone, vec3(color.a)), color.a);
}`

export function createClothRenderer(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true })
  if (!gl) return null

  const compile = (type, source) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return shader
  }
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const points = []
  const triangles = []
  for (let r = 0; r <= ROWS; r += 1) for (let c = 0; c <= COLUMNS; c += 1) points.push(c / COLUMNS, r / ROWS)
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLUMNS; c += 1) {
      const i = r * (COLUMNS + 1) + c
      triangles.push(i, i + 1, i + COLUMNS + 1, i + 1, i + COLUMNS + 2, i + COLUMNS + 1)
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW)
  const p = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)

  const uniform = Object.fromEntries(
    ['screen', 'box', 'pegs', 'pose', 'clock', 'shift', 'shadow'].map((name) => [name, gl.getUniformLocation(program, name)]),
  )

  return {
    resize(width, height, ratio) {
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uniform.screen, width, height)
    },
    // Uploads a canvas as the picture on a cloth. Pass the old texture to update it.
    upload(source, texture = gl.createTexture()) {
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
      for (const [name, value] of [
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
        [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      ]) gl.texParameteri(gl.TEXTURE_2D, name, value)
      return texture
    },
    forget(texture) {
      gl.deleteTexture(texture)
    },
    draw(cloths, time) {
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      for (const shadow of [0.42, 0]) {
        gl.uniform1f(uniform.shadow, shadow)
        gl.uniform2f(uniform.shift, shadow ? 20 : 0, shadow ? 26 : 0)
        cloths.forEach((c) => {
          gl.bindTexture(gl.TEXTURE_2D, c.texture)
          gl.uniform4f(uniform.box, c.x, c.width, c.height, c.sag)
          gl.uniform2f(uniform.pegs, c.left, c.right)
          gl.uniform4f(uniform.pose, c.swing, c.bend, c.billow, c.folds)
          gl.uniform2f(uniform.clock, time, c.seed)
          gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0)
        })
      }
    },
    destroy() {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
