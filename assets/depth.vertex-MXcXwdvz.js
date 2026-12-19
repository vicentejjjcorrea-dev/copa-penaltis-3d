import{M as e,j as t,ln as n}from"./index-1FlTH5E7.js";import{i as r,n as i,r as a,t as o}from"./bakedVertexAnimation-kvPqEkLP.js";import{i as s,n as c,r as l,t as u}from"./morphTargetsVertex-Brwh4b6a.js";import{n as d,t as f}from"./clipPlaneVertex-0XXwnBdh.js";import{t as p}from"./pointCloudVertex-C4OcTR3j.js";var m=`pointCloudVertexDeclaration`,h=`#ifdef POINTSIZE
uniform float pointSize;
#endif
`;n.IncludesShadersStore[m]||(n.IncludesShadersStore[m]=h);var g={name:m,shader:h},_=`depthVertexShader`,v=`attribute vec3 position;
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<clipPlaneVertexDeclaration>
#include<instancesDeclaration>
uniform mat4 viewProjection;uniform vec2 depthValues;
#if defined(ALPHATEST) || defined(NEED_UV)
varying vec2 vUV;uniform mat4 diffuseMatrix;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#endif
#ifdef STORE_CAMERASPACE_Z
uniform mat4 view;varying vec4 vViewPos;
#endif
#include<pointCloudVertexDeclaration>
varying float vDepthMetric;
#define CUSTOM_VERTEX_DEFINITIONS
void main(void)
{vec3 positionUpdated=position;
#ifdef UV1
vec2 uvUpdated=uv;
#endif
#ifdef UV2
vec2 uv2Updated=uv2;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);
#include<clipPlaneVertex>
gl_Position=viewProjection*worldPos;
#ifdef STORE_CAMERASPACE_Z
vViewPos=view*worldPos;
#else
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetric=((-gl_Position.z+depthValues.x)/(depthValues.y));
#else
vDepthMetric=((gl_Position.z+depthValues.x)/(depthValues.y));
#endif
#endif
#if defined(ALPHATEST) || defined(BASIC_RENDER)
#ifdef UV1
vUV=vec2(diffuseMatrix*vec4(uvUpdated,1.0,0.0));
#endif
#ifdef UV2
vUV=vec2(diffuseMatrix*vec4(uv2Updated,1.0,0.0));
#endif
#endif
#include<pointCloudVertex>
}
`;n.ShadersStore[_]||(n.ShadersStore[_]=v);var y=[r,a,s,l,d,e,g,c,u,t,i,o,f,p];for(let e of y)n.IncludesShadersStore[e.name]||(n.IncludesShadersStore[e.name]=e.shader);var b={name:_,shader:v};export{b as depthVertexShader};