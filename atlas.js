// A curved photographic print with a grain and tile transition. Coordinates
// stay in image space, so the camera can change aspect ratio mid-transition.
window.startAtlas = function (canvas, image) {
 const T=window.ASHEN_THREE;
 if(!T)return null;
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
 if(!gl)return null;
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true});
 const scene=new T.Scene();
 const distance=2.7, camera=new T.PerspectiveCamera(2*Math.atan(1/distance)*180/Math.PI,1,.1,14);
 camera.position.z=distance;
 const vec=(x=0,y=0)=>new T.Vector2(x,y);
 function plate(image){
  const t=new T.Texture(image);t.needsUpdate=true;
  return t;
 }
 const tex=plate(image);
 const u={
  a:{value:tex},b:{value:tex},
  pan:{value:vec()},view:{value:1},progress:{value:0},direction:{value:1},
  seconds:{value:0},bend:{value:.135}
 };
 const surface=new T.Mesh(new T.PlaneGeometry(2,2,90,26),new T.ShaderMaterial({
  uniforms:u,
  vertexShader:`
   uniform vec2 pan;
   uniform float view,seconds,progress,direction,bend;
   varying vec2 st;
   void main(){
    st=uv;
    float x=position.x;
    float flex=sin(progress*3.14159265);
    float curve=bend+.065*flex+.009*sin(seconds*.78);
    vec3 p=position;
    p.x*=view*(.945-curve);
    p.y*=.927-curve;
    p.z=2.7*curve*x*x;
    p.z+=.078*x*pan.x+.046*position.y*pan.y;
    p.z+=.15*sin((x*direction-progress*2.)*3.14)*flex;
    p.y+=x*pan.y*.013;
    p.x+=pan.x*.015;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 st;
   uniform sampler2D a,b;
   uniform float view,progress,direction,seconds;
   float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*.1031);
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
   }
   float noise(vec2 p){
    vec2 g=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(g),hash(g+vec2(1,0)),f.x),mix(hash(g+vec2(0,1)),hash(g+vec2(1)),f.x),f.y);
   }
   void main(){
    vec2 uv=st;
    vec3 c;
    if(progress<=0.){
     c=texture2D(a,uv).rgb;
    }else{
     vec2 grid=vec2(view,1.)*41.;
     vec2 cell=floor(uv*grid);
     vec2 p=uv*vec2(view,1.);
     float haze=noise(p*4.)*.55+noise(p*13.)*.29+noise(p*31.)*.16;
     float r=hash(cell);
     float d=mix(1.-uv.x,uv.x,step(0.,direction))*.47+haze*.37+r*.16;
     float cut=progress*1.34-.17-d;
     float mask=smoothstep(-.085,.085,cut);
     float edge=1.-smoothstep(0.,.165,abs(cut));
     vec2 tile=(cell+.5)/grid;
     uv=mix(uv,tile,smoothstep(.13,.68,edge)*.98);
     uv.x+=edge*(r-.5)*.12*direction;
     vec3 from=texture2D(a,uv).rgb;
     vec3 to=texture2D(b,uv).rgb;
     c=mix(from,to,mask);
     c+=edge*edge*(hash(cell+1.3)-.38)*.47;
    }
    c*=mix(.76,1.,smoothstep(0.,.37,st.x));
    float highlights=smoothstep(.42,.97,max(c.r,max(c.b,c.g)));
    float left=1.-smoothstep(.3,.5,st.x);
    float low=1.-smoothstep(.05,.28,st.y);
    float weight=mix(low,left,smoothstep(1.,1.35,view));
    c*=1.-.45*highlights*weight;
    gl_FragColor=vec4(c,1.);
   }`
 }));
 scene.add(surface);
 let target=vec(),raf=0,last=0,clock=0,changing=false,visible=true,ok=true;
 let animation=0;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 function paint(){
  if(!ok)return;
  renderer.render(scene,camera);
 }
 function loop(time){
  raf=0;
  if(!ok||!visible||document.hidden||motion.matches)return;
  const delta=time-last;
  if(changing||delta>=32){
   const dt=Math.min(delta,66)/1000;
   last=time;clock+=dt;
   u.seconds.value=clock;
   u.pan.value.lerp(target,1-Math.exp(-dt*5));
   if(changing){
    const f=Math.min(1,(time-animation)/1050);
    u.progress.value=f*f*(3-2*f);
    if(f===1)settle();
   }
   paint();
  }
  raf=requestAnimationFrame(loop);
 }
 function resume(){
  if(!raf&&ok&&visible&&!motion.matches&&!document.hidden)raf=requestAnimationFrame(loop);
 }
 function settle(){
  if(u.a.value!==u.b.value)u.a.value.dispose();
  u.a.value=u.b.value;
  u.progress.value=0;changing=false;
 }
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h||!ok)return;
  renderer.setPixelRatio(Math.min(2,devicePixelRatio,2048/Math.max(w,h)));
  renderer.setSize(w,h,false);
  u.view.value=camera.aspect=w/h;camera.updateProjectionMatrix();
  u.bend.value=w<h ? .050 : .095;paint();
 }
 const guard=new ResizeObserver(resize);
 guard.observe(canvas);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(canvas);
 document.addEventListener('visibilitychange',resume);
 motion.addEventListener('change',()=>{
  if(motion.matches){settle();u.pan.value.set(0,0);paint()}else resume();
 });
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;canvas.parentElement.classList.remove('ready-3d')});
 canvas.addEventListener('webglcontextrestored',()=>{ok=true;settle();resize();canvas.parentElement.classList.add('ready-3d');resume()});
 renderer.debug.onShaderError=()=>{ok=false};
 resize();
 if(!ok)return null;
 canvas.parentElement.classList.add('ready-3d');resume();
 return {
  select(next,direction,instant=false){
   if(changing)settle();
   u.b.value=plate(next);
   u.direction.value=direction;
   if(instant||motion.matches||!visible||!ok){settle();paint();return}
   animation=performance.now();changing=true;resume();
  },
  point(x,y){target.set(x,y)}
 };
};
