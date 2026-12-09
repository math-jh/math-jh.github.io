"""Hyperboloid string model on a black box, for the blog hero.

Bottom ring fixed on the box lid, top ring turned by alpha about the axle.
Each cord joins (R cos t, R sin t, zb) to (R cos(t+alpha), R sin(t+alpha), zt),
so for 0 < |alpha| < 180 deg the cords are one ruling of a hyperboloid of one
sheet with waist radius R cos(alpha/2); alpha and -alpha give the two rulings
of the same surface. |alpha| stays below 180 deg (180 = cone, singular).

The defaults are the published hero. Usage (Blender CLI):
  Blender -b --factory-startup -P scene.py -- --mode stills --alphas 100,0,-100 --out DIR
  Blender -b --factory-startup -P scene.py -- --mode anim --out DIR

anim renders alpha(t) = center + amp*cos(2 pi t / period) for the first half of
the cycle only (frames 0..n/2); the second half is the first half reversed, so
the loop is assembled afterwards as forward + reverse. Existing frames are
skipped, so an interrupted run resumes where it stopped.
"""
import argparse
import math
import os
import random
import sys

import bpy
from mathutils import Vector

# ---------------------------------------------------------------- arguments
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--mode", choices=["stills", "anim"], default="stills")
ap.add_argument("--alphas", default="100,0,-100")
ap.add_argument("--amp", type=float, default=100.0)      # degrees
ap.add_argument("--center", type=float, default=0.0)     # degrees
ap.add_argument("--period", type=float, default=32.0)    # seconds per full cycle
ap.add_argument("--fps", type=int, default=24)
ap.add_argument("--res", default="2880x1152")      # 2x for a 1440-px-wide window
ap.add_argument("--samples", type=int, default=128)
ap.add_argument("--out", required=True)
ap.add_argument("--tag", default="")
ap.add_argument("--shift-x", type=float, default=-0.12)  # model at ~62% from left
ap.add_argument("--elev", type=float, default=13.0)      # camera elevation (deg)
ap.add_argument("--dist", type=float, default=3.9)
ap.add_argument("--target-z", type=float, default=0.13)
ap.add_argument("--spot-y", type=float, default=-0.5)
ap.add_argument("--spot-z", type=float, default=2.3)
ap.add_argument("--spot-energy", type=float, default=650.0)
ap.add_argument("--spot-size", type=float, default=18.0)  # key light cone angle (deg): lid and model only
ap.add_argument("--spot-blend", type=float, default=0.2)   # soft edge of the cone (0..1)
ap.add_argument("--key-soft", type=float, default=0.12)    # key light radius (m): larger = softer, lighter shadows
ap.add_argument("--fill", type=float, default=0.0)         # weak front fill for the box face (W, 0 = off)
ap.add_argument("--wash-energy", type=float, default=200.0)  # downlight near the curtain (W, 0 = off)
ap.add_argument("--wash-size", type=float, default=36.0)   # its cone angle (deg)
ap.add_argument("--wash-blend", type=float, default=0.5)
ap.add_argument("--wash-y", type=float, default=0.75)
ap.add_argument("--wash-z", type=float, default=1.5)
ap.add_argument("--ambient", type=float, default=0.10)     # world grey level, lifts the whole curtain a little
ap.add_argument("--top-shadow", type=int, default=1)        # 0: top ring, spokes and hub cast no shadow
ap.add_argument("--exposure", type=float, default=0.15)
args = ap.parse_args(argv)
os.makedirs(args.out, exist_ok=True)

# ---------------------------------------------------------------- dimensions (metres)
R = 0.15            # cord attachment circle radius (centre line of the ring bands)
BAND_H = 0.016      # ring band height
BAND_T = 0.007      # ring band radial thickness
H = 0.27            # vertical distance between the cord attachment heights
N = 48              # number of cords
CORD_R = 0.0022     # cord radius
ZB = BAND_H / 2     # bottom attachment height (bottom ring stands on the lid, z = 0)
ZT = ZB + H         # top attachment height
BOX_W, BOX_H = 0.42, 0.60
CURTAIN_Y = 1.1     # curtain plane behind the model

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


# ---------------------------------------------------------------- materials
def principled(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    return m, m.node_tree, m.node_tree.nodes["Principled BSDF"]


def setin(bsdf, key, value):
    try:
        bsdf.inputs[key].default_value = value
    except KeyError:
        print(f"[scene] principled input missing: {key}")


def ramp(nt, stops):
    r = nt.nodes.new("ShaderNodeValToRGB")
    els = r.color_ramp.elements
    while len(els) < len(stops):
        els.new(0.5)
    for e, (pos, col) in zip(els, stops):
        e.position = pos
        e.color = (*col, 1.0) if len(col) == 3 else col
    return r


def noise(nt, coord_out, scale, detail=6.0, rough=0.6):
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = scale
    n.inputs["Detail"].default_value = detail
    n.inputs["Roughness"].default_value = rough
    nt.links.new(coord_out, n.inputs["Vector"])
    return n


# aged dark brass: tarnish blotches darken the colour and raise the roughness
brass, nt, b = principled("AgedBrass")
setin(b, "Metallic", 1.0)
tc = nt.nodes.new("ShaderNodeTexCoord")
nz = noise(nt, tc.outputs["Object"], 55.0, 8.0, 0.65)
col = ramp(nt, [(0.38, (0.13, 0.09, 0.045)), (0.62, (0.46, 0.33, 0.15))])
rgh = ramp(nt, [(0.38, (0.62, 0.62, 0.62)), (0.62, (0.36, 0.36, 0.36))])
nt.links.new(nz.outputs["Fac"], col.inputs["Fac"])
nt.links.new(nz.outputs["Fac"], rgh.inputs["Fac"])
nt.links.new(col.outputs["Color"], b.inputs["Base Color"])
nt.links.new(rgh.outputs["Color"], b.inputs["Roughness"])

# twisted cotton: 3-strand helix bump + fibre noise stretched along the cord
cotton, nt, b = principled("Cotton")
setin(b, "Base Color", (0.80, 0.76, 0.67, 1.0))
setin(b, "Roughness", 0.9)
setin(b, "Sheen Weight", 0.6)
setin(b, "Sheen Roughness", 0.5)
tc = nt.nodes.new("ShaderNodeTexCoord")
sep = nt.nodes.new("ShaderNodeSeparateXYZ")
nt.links.new(tc.outputs["Object"], sep.inputs[0])
atn = nt.nodes.new("ShaderNodeMath"); atn.operation = "ARCTAN2"
nt.links.new(sep.outputs["Y"], atn.inputs[0]); nt.links.new(sep.outputs["X"], atn.inputs[1])
m3 = nt.nodes.new("ShaderNodeMath"); m3.operation = "MULTIPLY"; m3.inputs[1].default_value = 3.0
nt.links.new(atn.outputs[0], m3.inputs[0])
kz = nt.nodes.new("ShaderNodeMath"); kz.operation = "MULTIPLY"; kz.inputs[1].default_value = 85.0
nt.links.new(sep.outputs["Z"], kz.inputs[0])
ph = nt.nodes.new("ShaderNodeMath"); ph.operation = "ADD"
nt.links.new(m3.outputs[0], ph.inputs[0]); nt.links.new(kz.outputs[0], ph.inputs[1])
sn = nt.nodes.new("ShaderNodeMath"); sn.operation = "SINE"
nt.links.new(ph.outputs[0], sn.inputs[0])
fib = noise(nt, tc.outputs["Object"], 18.0, 10.0, 0.7)
fm = nt.nodes.new("ShaderNodeMath"); fm.operation = "MULTIPLY_ADD"
fm.inputs[1].default_value = 0.5
nt.links.new(fib.outputs["Fac"], fm.inputs[0]); nt.links.new(sn.outputs[0], fm.inputs[2])
bump = nt.nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.8
bump.inputs["Distance"].default_value = 0.0012
nt.links.new(fm.outputs[0], bump.inputs["Height"])
nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
tint = ramp(nt, [(0.3, (0.70, 0.66, 0.57)), (0.7, (0.84, 0.80, 0.71))])
nt.links.new(fib.outputs["Fac"], tint.inputs["Fac"])
nt.links.new(tint.outputs["Color"], b.inputs["Base Color"])

# matte black pedestal (paint with a faint grain)
box_mat, nt, b = principled("MatteBlack")
setin(b, "Base Color", (0.006, 0.006, 0.006, 1.0))
setin(b, "Roughness", 1.0)
setin(b, "Specular IOR Level", 0.06)
tc = nt.nodes.new("ShaderNodeTexCoord")
gr = noise(nt, tc.outputs["Object"], 300.0, 4.0, 0.5)
bp = nt.nodes.new("ShaderNodeBump")
bp.inputs["Strength"].default_value = 0.08
nt.links.new(gr.outputs["Fac"], bp.inputs["Height"])
nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])

# charcoal velvet for the curtain and the floor
def velvet(name, c):
    m, nt, b = principled(name)
    setin(b, "Base Color", (c, c, c * 1.08, 1.0))
    setin(b, "Roughness", 1.0)
    setin(b, "Specular IOR Level", 0.1)
    setin(b, "Sheen Weight", 1.0)
    setin(b, "Sheen Roughness", 0.35)
    return m


curtain_mat = velvet("Curtain", 0.045)
nt = curtain_mat.node_tree
tc = nt.nodes.new("ShaderNodeTexCoord")
mott = noise(nt, tc.outputs["Object"], 3.0, 6.0, 0.6)
mc = ramp(nt, [(0.3, (0.032, 0.032, 0.035)), (0.7, (0.058, 0.058, 0.062))])
nt.links.new(mott.outputs["Fac"], mc.inputs["Fac"])
nt.links.new(mc.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"])
pile = noise(nt, tc.outputs["Object"], 900.0, 3.0, 0.5)      # velvet pile grain
pb = nt.nodes.new("ShaderNodeBump")
pb.inputs["Strength"].default_value = 0.35
nt.links.new(pile.outputs["Fac"], pb.inputs["Height"])
nt.links.new(pb.outputs["Normal"], nt.nodes["Principled BSDF"].inputs["Normal"])
setin(nt.nodes["Principled BSDF"], "Sheen Roughness", 0.22)
floor_mat = velvet("Floor", 0.02)

hole_mat, nt, b = principled("Hole")
setin(b, "Base Color", (0.004, 0.003, 0.002, 1.0))
setin(b, "Roughness", 1.0)


# ---------------------------------------------------------------- geometry helpers
def mesh_object(name, verts, faces, mat, smooth_faces=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    for i, p in enumerate(me.polygons):
        p.use_smooth = True if smooth_faces is None else smooth_faces[i]
    o = bpy.data.objects.new(name, me)
    scene.collection.objects.link(o)
    me.materials.append(mat)
    return o


def ring_band(name, zc, segs=256):
    """Rectangle (BAND_T x BAND_H) revolved about the z axis. Outer and inner
    walls are smooth, top and bottom faces flat, and the four groups do not
    share vertices, so the edges stay sharp."""
    ri, ro = R - BAND_T / 2, R + BAND_T / 2
    z0, z1 = zc - BAND_H / 2, zc + BAND_H / 2
    verts, faces, smooth = [], [], []

    def strip(p0, p1, reverse, sm):
        base = len(verts)
        for i in range(segs):
            t = 2 * math.pi * i / segs
            c, s = math.cos(t), math.sin(t)
            verts.append((p0[0] * c, p0[0] * s, p0[1]))
            verts.append((p1[0] * c, p1[0] * s, p1[1]))
        for i in range(segs):
            j = (i + 1) % segs
            a, b_, c_, d = base + 2 * i, base + 2 * j, base + 2 * j + 1, base + 2 * i + 1
            faces.append((a, d, c_, b_) if reverse else (a, b_, c_, d))
            smooth.append(sm)

    strip((ro, z0), (ro, z1), False, True)    # outer wall, normal outward
    strip((ri, z0), (ri, z1), True, True)     # inner wall, normal inward
    strip((ri, z1), (ro, z1), True, False)    # top, normal up
    strip((ri, z0), (ro, z0), False, False)   # bottom, normal down
    return mesh_object(name, verts, faces, brass, smooth)


def rod(name, p0, p1, radius, mat, verts=16):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=1.0, depth=2.0)
    o = bpy.context.object
    o.name = name
    place_rod(o, Vector(p0), Vector(p1), radius)
    o.data.materials.append(mat)
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def place_rod(o, p0, p1, radius):
    d = p1 - p0
    o.location = (p0 + p1) / 2
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = d.to_track_quat("Z", "Y")
    o.scale = (radius, radius, d.length / 2)


def holes(prefix, zc, parent=None):
    """Dark plugs flush with the outer wall where the cords pass through."""
    ro = R + BAND_T / 2
    for k in range(N):
        t = 2 * math.pi * k / N
        u = Vector((math.cos(t), math.sin(t), 0))
        p0 = u * (ro - 0.0012) + Vector((0, 0, zc))
        p1 = u * (ro + 0.0002) + Vector((0, 0, zc))
        h = rod(f"{prefix}{k:02d}", p0, p1, 0.0026, hole_mat, 12)
        if parent:
            h.parent = parent


# ---------------------------------------------------------------- pedestal, curtain, floor
bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, -BOX_H / 2))
box = bpy.context.object
box.name = "Box"
box.scale = (BOX_W, BOX_W, BOX_H)
bev = box.modifiers.new("bevel", "BEVEL")
bev.width = 0.002
bev.segments = 2
box.data.materials.append(box_mat)

# soft hanging folds: a run of rounded ridges and valleys of varied width, with
# no narrow creases (those catch the light as thin white lines). Toward the floor
# each fold widens a little and deepens, and the fold lines wander slowly
# sideways with height, as heavy cloth does.
rng = random.Random(11)
folds, x, sgn = [], -2.6, 1
while x < 2.6:
    half = rng.uniform(0.09, 0.19)               # half wavelength of this fold
    x += half
    folds.append((x, half * 0.62, sgn * rng.uniform(0.030, 0.060),
                  rng.uniform(0, 6.28), rng.uniform(0.6, 1.4)))
    sgn = -sgn


def curtain_y(x, z, z0, z1):
    u = (z - z0) / (z1 - z0)                     # 0 at the floor, 1 at the top
    depth = 1.3 - 0.6 * u
    widen = 1.25 - 0.25 * u
    y = 0.0
    for c, w, d, phs, f in folds:
        xc = c + 0.03 * math.sin(f * z + phs)
        y += d * depth * math.exp(-((x - xc) / (w * widen)) ** 2)
    return CURTAIN_Y + y


cv, cf = [], []
NX, NZ = 1400, 40
X0, X1, Z0, Z1 = -2.2, 2.2, -BOX_H, 2.4
for j in range(NZ + 1):
    z = Z0 + (Z1 - Z0) * j / NZ
    for i in range(NX + 1):
        x = X0 + (X1 - X0) * i / NX
        cv.append((x, curtain_y(x, z, Z0, Z1), z))
for j in range(NZ):
    for i in range(NX):
        a = j * (NX + 1) + i
        cf.append((a, a + 1, a + NX + 2, a + NX + 1))   # normal toward -y (camera)
mesh_object("Curtain", cv, cf, curtain_mat)
# the floor runs on behind the curtain, so no gap opens under a receding fold
mesh_object("Floor", [(-3, -4, -BOX_H), (3, -4, -BOX_H), (3, CURTAIN_Y + 2, -BOX_H),
                      (-3, CURTAIN_Y + 2, -BOX_H)], [(0, 1, 2, 3)], floor_mat)

# ---------------------------------------------------------------- the model
ring_band("BottomRing", ZB)
holes("BottomHole", ZB)
rod("AxleFoot", (0, 0, 0), (0, 0, 0.004), 0.016, brass, 48)
rod("Axle", (0, 0, 0), (0, 0, ZT + 0.024), 0.004, brass, 24)

top = bpy.data.objects.new("TopAssembly", None)
scene.collection.objects.link(top)
ring_band("TopRing", ZT).parent = top
holes("TopHole", ZT, top)
rod("Hub", (0, 0, ZT - 0.009), (0, 0, ZT + 0.009), 0.014, brass, 48).parent = top
for k in range(24):
    p = 2 * math.pi * k / 24
    a = (0.014 * math.cos(p), 0.014 * math.sin(p), ZT)
    e = ((R - BAND_T / 2) * math.cos(p), (R - BAND_T / 2) * math.sin(p), ZT)
    rod(f"Spoke{k:02d}", a, e, 0.0017, brass, 12).parent = top

if not args.top_shadow:
    for o in top.children:
        o.visible_shadow = False

cords = [rod(f"Cord{k:02d}", (R, 0, ZB), (R, 0.001, ZT), CORD_R, cotton, 20) for k in range(N)]


def set_alpha(alpha_deg):
    al = math.radians(alpha_deg)
    top.rotation_euler = (0, 0, al)
    for k, o in enumerate(cords):
        t = 2 * math.pi * k / N
        p0 = Vector((R * math.cos(t), R * math.sin(t), ZB))
        p1 = Vector((R * math.cos(t + al), R * math.sin(t + al), ZT))
        place_rod(o, p0, p1, CORD_R)


# ---------------------------------------------------------------- lights, world, camera
def aim(obj, at):
    e = bpy.data.objects.new(obj.name + "Aim", None)
    e.location = at
    scene.collection.objects.link(e)
    c = obj.constraints.new("TRACK_TO")
    c.target = e
    c.track_axis = "TRACK_NEGATIVE_Z"
    c.up_axis = "UP_Y"


bpy.ops.object.light_add(type="SPOT", location=(0, args.spot_y, args.spot_z))
spot = bpy.context.object
spot.name = "Key"
spot.data.energy = args.spot_energy
spot.data.spot_size = math.radians(args.spot_size)
spot.data.spot_blend = args.spot_blend
spot.data.shadow_soft_size = args.key_soft
aim(spot, (0, 0, 0.12))

if args.fill > 0:
    bpy.ops.object.light_add(type="AREA", location=(0, -2.6, 0.2))
    fill = bpy.context.object
    fill.name = "Fill"
    fill.data.energy = args.fill
    fill.data.size = 2.0
    aim(fill, (0, 0, 0.0))

if args.wash_energy > 0:
    # straight down, just in front of the curtain behind the model: the cone
    # misses the model and grazes the curtain, leaving the scallop (a hyperbola
    # opening downward) of an overhead light
    bpy.ops.object.light_add(type="SPOT", location=(0, args.wash_y, args.wash_z))
    wl = bpy.context.object
    wl.name = "Wash"
    wl.data.energy = args.wash_energy
    wl.data.spot_size = math.radians(args.wash_size)
    wl.data.spot_blend = args.wash_blend
    wl.data.shadow_soft_size = 0.05
    wl.rotation_euler = (0, 0, 0)               # spot lights point along -Z

world = bpy.data.worlds.new("World")
world.use_nodes = True
# ambient grey lights the scene, but camera rays see black
wt = world.node_tree
amb = wt.nodes["Background"]
amb.inputs["Color"].default_value = (args.ambient, args.ambient, args.ambient, 1)
blk = wt.nodes.new("ShaderNodeBackground")
blk.inputs["Color"].default_value = (0, 0, 0, 1)
lp = wt.nodes.new("ShaderNodeLightPath")
mix = wt.nodes.new("ShaderNodeMixShader")
wt.links.new(lp.outputs["Is Camera Ray"], mix.inputs["Fac"])
wt.links.new(amb.outputs["Background"], mix.inputs[1])
wt.links.new(blk.outputs["Background"], mix.inputs[2])
wt.links.new(mix.outputs["Shader"], wt.nodes["World Output"].inputs["Surface"])
scene.world = world

bpy.ops.object.camera_add(location=(0, -args.dist,
                                    args.target_z + args.dist * math.tan(math.radians(args.elev))))
cam = bpy.context.object
cam.data.lens = 85
cam.data.sensor_width = 36
cam.data.sensor_fit = "HORIZONTAL"
cam.data.shift_x = args.shift_x
aim(cam, (0, 0, args.target_z))
scene.camera = cam

# ---------------------------------------------------------------- render settings
w, h = (int(v) for v in args.res.lower().split("x"))
r = scene.render
r.engine = "CYCLES"
r.resolution_x, r.resolution_y = w, h
r.resolution_percentage = 100
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGB"
scene.cycles.samples = args.samples
try:
    scene.cycles.use_denoising = True
except AttributeError:
    pass
scene.view_settings.exposure = args.exposure
for look in ("AgX - Medium High Contrast", "Medium High Contrast"):
    try:
        scene.view_settings.look = look
        break
    except TypeError:
        continue

prefs = bpy.context.preferences.addons["cycles"].preferences
for dev in ("METAL", "NONE"):
    try:
        prefs.compute_device_type = dev
        break
    except TypeError:
        continue
prefs.get_devices()
for d in prefs.devices:
    # GPU only: leaving the CPU device on saturates the Mac and stalls its UI
    d.use = d.type != "CPU" or prefs.compute_device_type == "NONE"
scene.cycles.device = "GPU" if prefs.compute_device_type != "NONE" else "CPU"
print("[scene] blender", bpy.app.version_string, "device", prefs.compute_device_type,
      [d.name for d in prefs.devices if d.use], flush=True)


def render_to(path):
    r.filepath = path
    bpy.ops.render.render(write_still=True)
    print("[scene] wrote", path, flush=True)


if args.mode == "stills":
    for a in args.alphas.split(","):
        a = float(a)
        set_alpha(a)
        render_to(os.path.join(args.out, f"{args.tag}alpha_{a:+04.0f}.png"))
else:
    n = int(round(args.period * args.fps))
    for f in range(n // 2 + 1):
        path = os.path.join(args.out, f"{args.tag}f{f:04d}.png")
        if os.path.exists(path):
            continue
        set_alpha(args.center + args.amp * math.cos(2 * math.pi * f / n))
        render_to(path)
