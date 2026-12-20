import{M as e,j as t,ln as n}from"./index-DMES4Jgm.js";import{i as r,n as i,r as a,t as o}from"./bakedVertexAnimation-CK0aHG3N.js";import{n as s,t as c}from"./clipPlaneVertex-CaglZAim.js";import{n as l,t as u}from"./fogVertex-BfTLmADe.js";import{t as d}from"./vertexColorMixing-X9OzoUYE.js";var f=`colorVertexShader`,p=`attribute vec3 position;
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform mat4 view;
#endif
#include<instancesDeclaration>
uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*worldPos;} else {gl_Position=viewProjectionR*worldPos;}
#else
gl_Position=viewProjection*worldPos;
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`;n.ShadersStore[f]||(n.ShadersStore[f]=p);var m=[r,a,s,l,e,t,i,o,c,u,d];for(let e of m)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);var h={name:f,shader:p};export{h as colorVertexShader};