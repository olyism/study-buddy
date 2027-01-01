"""Run from repo root with Blender 4.3 bpy. 10 units from sole to crown, -Y front."""
import bpy as b
from math import sin,cos,pi
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[3]
out=root/'public/cloud-club'
src=Path(__file__).parent
b.ops.wm.read_factory_settings(use_empty=True)
scene=b.context.scene
def mat(name,hex,rough=.34,metal=0):
    m=b.data.materials.new(name)
    m.use_nodes=True
    shader=m.node_tree.nodes['Principled BSDF']
    shader.inputs['Base Color'].default_value=[(v/255)**2.2 for v in bytes.fromhex(hex)]+[1]
    shader.inputs['Roughness'].default_value=rough
    shader.inputs['Metallic'].default_value=metal
    return m
mint=mat('Mint','80e6b2')
green=mat('Matcha','55b482')
milk=mat('Cream','fff6e6')
pearl=mat('Pearl','fffdfb')
skin=mat('Peach','ffcca6',.52)
hair=mat('Ink','282943',.29)
eye=mat('Lash','17152b',.52)
blush=mat('Blush','ff9c8d',.6)
lip=mat('Smile','dc4645')
silver=mat('Silver','c3c9e0',.29,.38)
pink=mat('Opal','efbafd',.23,.2)
def group(name,pos,parent=None):
    o=b.data.objects.new(name,None)
    scene.collection.objects.link(o)
    o.location=pos
    if parent:
        o.parent=parent
        o.location-=parent.location
    return o
body=group('Mint',(0,0,0))
head=group('Head',(0,0,7.42),body)
def finish(o,name,m,parent):
    o.name=name
    o.data.materials.append(m)
    for p in getattr(o.data,"polygons",[]): p.use_smooth=True
    o.parent=parent
    o.location-=parent.location
    return o
def ball(name,m,p,r,parent=body,tilt=0):
    b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,location=p)
    o=b.context.object
    o.scale=r
    o.rotation_euler.y=tilt
    return finish(o,name,m,parent)
def mesh(name,m,verts,faces,parent,sub=0):
    data=b.data.meshes.new(name)
    data.from_pydata(verts,[],faces)
    data.update()
    o=b.data.objects.new(name,data)
    scene.collection.objects.link(o)
    if sub:
        mod=o.modifiers.new('Polish','SUBSURF')
        mod.levels=sub
        mod.render_levels=sub
    return finish(o,name,m,parent)
def loft(name,m,rows,parent=body,n=24,pleat=False):
    # bottom to top, cross sections (height, x, y, width radius, depth radius)
    verts=[]
    for z,x,y,w,d in rows:
        for i in range(n):
            t=2*pi*i/n
            k=1+.036*cos(16*t) if pleat else 1
            verts.append((x+w*cos(t)*k,y+d*sin(t)*k,z))
    faces=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(rows)-1) for j in range(n)]
    faces.extend([tuple(reversed(range(n))),tuple(range(len(verts)-n,len(verts)))])
    return mesh(name,m,verts,faces,parent,1)
def tube(name,m,points,r,parent=body):
    c=b.data.curves.new(name,'CURVE')
    c.dimensions='3D'
    c.resolution_u=5
    c.bevel_depth=r
    c.bevel_resolution=3
    c.use_fill_caps=True
    s=c.splines.new('BEZIER')
    s.bezier_points.add(len(points)-1)
    for a,p in zip(s.bezier_points,points):
        a.co=p[:3]
        a.radius=p[3] if len(p)>3 else 1
        a.handle_left_type=a.handle_right_type='AUTO'
    o=b.data.objects.new(name,c)
    scene.collection.objects.link(o)
    return finish(o,name,m,parent)
def star(name,m,x,y,z,r,parent=body):
    vs=[]
    for dy in [-.055,.055]:
        for j in range(10):
            t=j*pi/5
            k=r*(.55 if j%2 else 1)
            vs.append((x+k*sin(t),y+dy,z+k*cos(t)))
    o=mesh(name,m,vs,[tuple(reversed(range(10))),tuple(range(10,20))]+[(j,(j+1)%10,10+(j+1)%10,10+j) for j in range(10)],parent)
    mod=o.modifiers.new('Rounded points','BEVEL')
    mod.width=.038
    mod.segments=3
    o.modifiers.new('Highlights','WEIGHTED_NORMAL')
# Head and sculpted bob
ball('Neck',skin,(0,0,7.3),(.29,.31,.56))
loft('Face',skin,[(7.55,0,-.13,.29,.42),(7.6,0,-.15,.69,.69),(7.89,0,-.15,1.03,.91),(8.44,0,-.11,1.1,1),(9.22,0,0,1.07,.98),(9.64,0,0,.59,.54)],head,40)
ball('Bob',hair,(0,.34,8.64),(1.43,1.07,1.29),head)
for i in range(-4,5):
    a=i*.375
    x,y=sin(a),cos(a)
    tube('Lock',hair,[(.08*x,.15,9.86,.32),(.76*x,.21+.63*y,9.52,1),(1.18*x,.18+.94*y,8.56,1.12),(.99*x,.14+.84*y,7.73,.88),(.72*x,.1+.68*y,7.5,.16)],.37,head)
for s in (-1,1):
    ball('Ear',skin,(s*1.03,-.32,8.1),(.17,.14,.24),head)
    tube('Fringe',hair,[(s*.04,-.42,9.73,.58),(s*.54,-.81,9.45,1.18),(s*1.05,-.81,8.73,1),(s*1.38,-.56,8.46,.08)],.31,head)
    tube('Curl',hair,[(s*1.07,-.53,8.98,1),(s*.99,-.65,8.26,1),(s*.86,-.65,7.78,.1)],.13,head)
    ball('EyeL' if s>0 else 'EyeR',eye,(s*.455,-1.016,8.33),(.119,.056,.224),head,s*.04)
    ball('Gleam',pearl,(s*.455+.025,-1.069,8.42),(.029,.013,.043),head)
    tube('Lash',eye,[(s*.49,-1.017,8.45),(s*.59,-.98,8.49),(s*.65,-.94,8.55,.28)],.031,head)
    tube('Brow',hair,[(s*.31,-1.035,8.72,.3),(s*.46,-.996,8.765),(s*.61,-.92,8.72,.25)],.032,head)
    ball('Rosy',blush,(s*.666,-.849,8.095),(.115,.024,.051),head).rotation_euler.z=s*.68
tube('Bangs',hair,[(-.02,-.55,9.72,.45),(-.26,-1,9.28,1.16),(-.18,-1.121,8.7,.87),(-.099,-1.114,8.59,.14)],.184,head)
tube('Wisp',hair,[(0,-.58,9.68),(.193,-1,9.1),(.16,-1.104,8.64,.12)],.087,head)
tube('Smile',lip,[(-.148,-1.021,8.015,.55),(0,-1.037,7.958),(.148,-1.021,8.015,.55)],.033,head)
star('Pin',milk,.928,-1.14,9.18,.18,head)
star('Pin',milk,1.086,-1.095,8.946,.16,head)
# Clothing
loft('Skirt',green,[(3.96,0,0,1.15,.75),(4,0,0,1.16,.76),(4.1,0,0,1.15,.75),(5.38,0,0,.73,.49),(5.42,0,0,.72,.48)],body,96,True)
loft('Jacket',mint,[(4.68,0,0,.98,.66),(4.74,0,0,1.1,.71),(5.18,0,0,1.13,.74),(6.26,0,0,.89,.625),(6.83,0,0,1.01,.58),(7.1,0,0,.46,.46),(7.13,0,0,.33,.38)])
for z,r,m in [(4.68,.16,mint),(4.69,.048,milk),(7.03,.125,mint)]:
    w,d=(1.05+(m==milk)*.015,.715+(m==milk)*.015) if z<5 else (.52,.47)
    loft('Rib',m,[(z+i*r,0,0,w,d) for i in [-1,-.97,.97,1]])
loft('Tee',milk,[(5.21,0,-.695,.115,.04),(5.24,0,-.695,.115,.04),(6.38,0,-.603,.16,.041),(6.92,0,-.53,.2,.06),(7.02,0,-.46,.18,.06)])
star('Patch',milk,.537,-.54,6.39,.287)
tube('Band',silver,[(-.49,-.52,7.12),(-.49,.1,7.19),(0,.48,7.2),(.49,.1,7.19),(.49,-.52,7.12)],.095)
for s in [-1,1]:
    for x,m in [(.303,hair),(.375,silver),(.485,pearl),(.514,silver)]:
        ball('Phone',m,(s*x,-.573,7.104),(.124,.319 if x<.5 else .248,.32 if x<.5 else .25))
    for z,y in [(4.68,-.715),(5.12,-.714),(5.54,-.683),(5.96,-.646),(6.72,-.555)]:
        ball('Snap',milk,(s*.235,y,z),(.054,.046,.054))
    tube('Pocket',milk,[(s*.936,-.383,5.15),(s*.759,-.514,5.43),(s*.638,-.536,5.61)],.054)
    arm=group('Wave' if s==-1 else 'Rest',(s*.888,0,6.556),body)
    loft('Sleeve',milk,[(4.94,s*1.546,0,.306,.324),(5.1,s*1.534,0,.43,.414),(5.33,s*1.417,0,.49,.476),(5.6,s*1.29,0,.382,.45),(6.34,s*.99,0,.36,.4),(6.75,s*.817,0,.26,.315),(6.79,s*.798,0,.146,.19)],arm)
    for z,h,m in [(4.875,.195,mint),(4.879,.046,milk)]:
        loft('Cuff',m,[(z+h*i,s*(1.58-h*i*.36),0,.327+(m==milk)*.008,.334+(m==milk)*.008) for i in [-1,-.96,.96,1]],arm)
    ball('Hand',skin,(s*1.708,0,4.457),(.184,.157,.348),arm,-s*.314)
    ball('Thumb',skin,(s*1.545,-.085,4.436),(.084,.081,.174),arm,s*.23)
    x=s*.527
    loft('Leg',skin,[(1.53,x,0,.19,.21),(2.05,x,.015,.255,.24),(2.54,x,0,.201,.22),(2.83,x,-.036,.221,.235),(3.1,x,0,.24,.245),(4.39,x,0,.356,.335)])
    loft('Sock',milk,[(z,x,0,r,r) for z,r in [(.76,.29),(.92,.36),(1.09,.266),(1.16,.367),(1.29,.319),(1.36,.27),(1.43,.33),(1.53,.288),(1.58,.3),(1.61,.296),(1.79,.3),(1.81,.28)]])
    loft('Sole',milk,[(z,x,-.19,w,d) for z,w,d in [(0,.434,.814),(.035,.476,.87),(.19,.477,.871),(.29,.467,.857),(.32,.43,.808)]])
    ball('Shoe',mint,(x,-.16,.486),(.443,.784,.353))
    ball('Toe',milk,(x,-.672,.384),(.42,.414,.214))
    ball('Tongue',mint,(x,-.238,.702),(.32,.374,.291))
    for i in range(3):
        y=-.736+.124*i
        z=.621+.112*i
        tube('Lace',milk,[(x-.234,y+.04,z-.042),(x,y,z+.049),(x+.234,y+.04,z-.042)],.039)
tube('Chain',silver,[(-.628,-.612,4.62),(-.666,-.672,4.32)],.021)
star('Charm',pink,-.666,-.702,4.208,.22)
# Keep the editable curves and modifiers in the source, bake only the web copy.
def aim(o,target):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(0,-24,5))
cam=scene.camera=b.context.object
cam.data.type='ORTHO'
cam.data.ortho_scale=10.6
aim(cam,(0,0,5))
for p,e,size in [((-5,-7,12),620,5),((5,-6,7),280,5),((1,4,12),600,4)]:
    b.ops.object.light_add(type='AREA',location=p)
    o=b.context.object
    o.data.energy=e
    o.data.shape='DISK'
    o.data.size=size
    aim(o,(0,0,5))
scene.world=b.data.worlds.new('Studio')
scene.world.color=(.37,.37,.41)
scene.render.engine='CYCLES'
scene.cycles.samples=12
scene.cycles.use_denoising=True
scene.render.film_transparent=True
scene.render.resolution_x=520
scene.render.resolution_y=900
scene.render.resolution_percentage=100
scene.view_settings.view_transform='Standard'
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=str(src/'Mint.blend'),compress=True)
def render(path):
    scene.render.filepath=str(path)
    b.ops.render.render(write_still=True)
render(src/'front.png')
cam.location=(6,20,6)
aim(cam,(0,0,5))
render(src/'back.png')
cam.location=(0,-24,5)
aim(cam,(0,0,5))
# Batch static parts per material and pivot for mobile.
b.ops.object.select_all(action='DESELECT')
for o in list(scene.objects):
    if o.type not in ('MESH','CURVE'): continue
    o.select_set(True)
    b.context.view_layer.objects.active=o
b.ops.object.convert(target='MESH')
for parent in [body]+[o for o in body.children if o.type=="EMPTY"]:
    if parent.type!='EMPTY': continue
    parts=[o for o in parent.children if o.type=='MESH' and not o.name.startswith(('Eye','Gleam','Lash'))]
    if not parts: continue
    b.ops.object.select_all(action='DESELECT')
    for o in parts: o.select_set(True)
    b.context.view_layer.objects.active=parts[0]
    b.ops.object.join()
    b.context.object.name=parent.name+'Parts'
b.ops.export_scene.gltf(filepath=str(out/'mint.glb'),export_format='GLB',export_animations=False,export_texcoords=False)
head.rotation_euler.y=-.11
b.data.objects['Wave'].rotation_euler.y=2.12
render(out/'mint.png')
