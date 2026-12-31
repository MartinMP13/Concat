import React from "react";
import {AbsoluteFill,interpolate,Sequence,useCurrentFrame} from "remotion";
const scenes=[
{tag:"BAJO LA LUPA • ECONOMÍA",title:"¡YA CAMBIÓ EL\nSALARIO MÍNIMO!",value:"MÉXICO 2027",detail:"Desde el 1 de enero de 2027 entraron en vigor los nuevos montos."},
{tag:"AUMENTO GENERAL",title:"SUBE 10.5%",value:"$348.12",detail:"Pesos por jornada diaria en la zona general."},
{tag:"ASÍ QUEDÓ",title:"ANTES Y AHORA",value:"$315.04  →  $348.12",detail:"El mínimo general aumentó 33 pesos con 8 centavos diarios."},
{tag:"¿CUÁNTO AL MES?",title:"MÁS DE DIEZ MIL PESOS",value:"$10,588.65",detail:"Equivalente mensual oficial: salario diario por 365 entre 12."},
{tag:"FRONTERA NORTE",title:"TAMBIÉN AUMENTA",value:"$462.91",detail:"Salario mínimo diario fronterizo: incremento de 5 por ciento."},
{tag:"LA COMPARACIÓN",title:"DOS ZONAS, DOS MONTOS",value:"$348.12  |  $462.91",detail:"General y Frontera Norte: montos diarios vigentes en 2027."},
{tag:"LO QUE DEBES SABER",title:"NO ES LO MISMO\nEN TODO EL PAÍS",value:"ZONA GENERAL / ZONA FRONTERIZA",detail:"La tarifa fronteriza solo aplica a los municipios incluidos en esa zona."},
{tag:"BAJO LA LUPA",title:"¿TE ALCANZA\nPARA VIVIR?",value:"COMENTA Y COMPARTE",detail:"El nuevo salario ya está vigente. ¿Qué opinas?"}
];
const durations=[180,210,210,210,210,240,270,270];
const Scene:React.FC<{data:typeof scenes[number];index:number}> = ({data,index})=>{
const f=useCurrentFrame();const y=interpolate(f,[0,15],[70,0],{extrapolateRight:"clamp"});const opacity=interpolate(f,[0,12],[0,1],{extrapolateRight:"clamp"});
return <AbsoluteFill style={{opacity,transform:"translateY("+y+"px)",padding:"110px 70px 90px",fontFamily:"Arial, sans-serif",color:"#fff",background:"linear-gradient(145deg,#090a0e 0%,#202128 55%,#08090d 100%)"}}>
<div style={{height:18,background:"#f5c400",position:"absolute",top:0,left:0,right:0}}/><div style={{fontSize:28,fontWeight:900,letterSpacing:3}}>BAJO LA LUPA <span style={{color:"#f5c400"}}>● EN DESARROLLO</span></div>
<div style={{marginTop:210,display:"inline-block",background:"#e32636",padding:"12px 20px",fontSize:26,fontWeight:900,letterSpacing:2}}>{data.tag}</div>
<div style={{fontSize:78,lineHeight:1.04,fontWeight:1000,letterSpacing:-2,whiteSpace:"pre-line",marginTop:34}}>{data.title}</div>
<div style={{marginTop:65,fontSize:76,fontWeight:1000,color:index===4?"#ff5147":"#f5c400",textShadow:"0 8px 45px #f5c40055"}}>{data.value}</div>
<div style={{marginTop:65,fontSize:35,lineHeight:1.3,fontWeight:600,color:"#ededed"}}>{data.detail}</div>
<div style={{marginTop:"auto",borderTop:"2px solid #ffffff55",paddingTop:24,display:"flex",justifyContent:"space-between",fontSize:23,fontWeight:900}}><span style={{color:"#f5c400"}}>INFORMACIÓN OFICIAL • 2027</span><span>0{index+1}/08</span></div>
<div style={{height:14,background:"#e32636",position:"absolute",bottom:0,left:0,right:0}}/>
</AbsoluteFill>;
};
export const SalaryNewsVideo:React.FC=()=>{let from=0;return <AbsoluteFill style={{background:"#090a0e"}}>{scenes.map((s,i)=>{const start=from;from+=durations[i];return <Sequence key={i} from={start} durationInFrames={durations[i]}><Scene data={s} index={i}/></Sequence>;})}</AbsoluteFill>;};