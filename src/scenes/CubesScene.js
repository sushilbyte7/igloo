import { siteConfig as Be } from '../config/siteConfig.js';
import { THREE } from '../engine/lib.js';
import { gsap as re } from '../engine/lib.js';
import { Cr, Nt, O3, Zo, k3, yE, z3 } from './IglooScene.js';
import { Er, Fd, Fe, Jo, Q, Ue, Ui, ae, h_, he, ie, ii, le, q, wg, zt } from '../engine/core.js';
import { Ht, Rc, Uc } from '../shaders/transitionMaterials.js';
import { VL, bg } from '../engine/bvhMesh.js';

const { Mesh: Ce, Int32BufferAttribute: Ev, Points: Fn, Group: Gi, Vector2: H, Object3D: It, HalfFloatType: Mi, LinearMipmapLinearFilter: Qs, MeshPhysicalMaterial: Ys, Color: Z, Vector3: b, BackSide: ei, FrontSide: es, ShaderMaterial: fe, LineBasicMaterial: ga, PMREMGenerator: kp, PlaneGeometry: kt, Float32BufferAttribute: nt, MeshBasicMaterial: or, BufferGeometry: ot, AdditiveBlending: pt, WebGLRenderTarget: vt, LineSegments: yr } = THREE;

class WL extends Ys {
	constructor(e = 5) {
		super();
		this.defines.AWESOME_SAMPLES = e;
		this.uniforms = {
			tTriangles: { value: le.load("igloo/triangles_tiling.ktx2", "srgb-repeat") },
			tBlue: { value: le.load("noises/blue-8-128-rgb.ktx2", "colordata-repeat") },
			uBlueOffset: { value: new H() },
			tMouseFrost: { value: null },
			uColorFrost: { value: new Z("#83a1c5") },
			uChromaticAberration: { value: .1 },
			uTransmission: { value: 1 },
			uThickness: { value: 2 },
			uAttenuationDistance: { value: 0 },
			uAttenuationColor: { value: new Z("#ffffff") },
			uTransmissionSamplerSize: { value: new H() },
			tTransmissionSamplerMap: { value: null },
			uResolution: { value: new H(1, 1) }
		};
		this.onBeforeCompile = (t) => {
			t.uniforms = {
				...t.uniforms,
				...this.uniforms
			};
			t.fragmentShader = `
                uniform float uChromaticAberration;
                uniform sampler2D tBlue;
                uniform vec2 uBlueOffset;
                uniform vec2 uResolution;

                uniform float uTransmission;
                uniform float uThickness;
                uniform float uAttenuationDistance;
                uniform vec3 uAttenuationColor;

                ${Uc}
                ${t.fragmentShader}
            `;
			t.fragmentShader = t.fragmentShader.replace("#include <transmission_pars_fragment>", `

                    uniform vec2 uTransmissionSamplerSize;
                    uniform sampler2D tTransmissionSamplerMap;

                    uniform mat4 modelMatrix;
                    uniform mat4 projectionMatrix;

                    varying vec3 vWorldPosition;

                    // Mipped Bicubic Texture Filtering by N8
                    // https://www.shadertoy.com/view/Dl2SDW

                    float w0( float a ) {

                        return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

                    }

                    float w1( float a ) {

                        return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

                    }

                    float w2( float a ){

                        return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

                    }

                    float w3( float a ) {

                        return ( 1.0 / 6.0 ) * ( a * a * a );

                    }

                    // g0 and g1 are the two amplitude functions
                    float g0( float a ) {

                        return w0( a ) + w1( a );

                    }

                    float g1( float a ) {

                        return w2( a ) + w3( a );

                    }

                    // h0 and h1 are the two offset functions
                    float h0( float a ) {

                        return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

                    }

                    float h1( float a ) {

                        return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

                    }

                    vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

                        uv = uv * texelSize.zw + 0.5;

                        vec2 iuv = floor( uv );
                        vec2 fuv = fract( uv );

                        float g0x = g0( fuv.x );
                        float g1x = g1( fuv.x );
                        float h0x = h0( fuv.x );
                        float h1x = h1( fuv.x );
                        float h0y = h0( fuv.y );
                        float h1y = h1( fuv.y );

                        vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
                        vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
                        vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
                        vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

                        return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
                            g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

                    }

                    vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
                        vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
                        vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
                        vec2 fLodSizeInv = 1.0 / fLodSize;
                        vec2 cLodSizeInv = 1.0 / cLodSize;
                        vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
                        vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
                        return mix( fSample, cSample, fract( lod ) );

                    }

                    vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

                        // Direction of refracted light.
                        vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

                        // Compute rotation-independant scaling of the model matrix.
                        vec3 modelScale;
                        modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
                        modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
                        modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

                        // The thickness is specified in local space.
                        return normalize( refractionVector ) * thickness * modelScale;

                    }

                    float applyIorToRoughness( const in float roughness, const in float ior ) {

                        // Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
                        // an IOR of 1.5 results in the default amount of microfacet refraction.
                        return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

                    }

                    vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

                        float lod = log2( uTransmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
                        return textureBicubic( tTransmissionSamplerMap, fragCoord.xy, lod );

                    }

                    vec4 getTransmissionSampleCheap( const in vec2 fragCoord, const in float roughness, const in float ior ) {
                        float lod = log2( uTransmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
                        return textureLod( tTransmissionSamplerMap, fragCoord.xy, lod );
                    }

                    vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

                        return vec3( 1.0 ); // fix

                        /*
                        if ( isinf( attenuationDistance ) ) {

                            // Attenuation distance is +∞, i.e. the transmitted color is not attenuated at all.
                            return vec3( 1.0 );

                        } else {

                            // Compute light attenuation using Beer's law.
                            vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
                            vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
                            return transmittance;

                        }
                        */
                    }

                vec4 getIBLVolumeRefraction2( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor, const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix, const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness, const in vec3 attenuationColor, const in float attenuationDistance ) {
                    vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
                    vec3 refractedRayExit = position + transmissionRay;
                    vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
                    vec2 refractionCoords = ndcPos.xy / ndcPos.w;
                    refractionCoords += 1.0;
                    refractionCoords /= 2.0;

                    vec4 transmittedLight = getTransmissionSampleCheap( refractionCoords, roughness, ior );
                    vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
                    vec3 attenuatedColor = transmittance * transmittedLight.rgb;
                    vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
                    float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
                    return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
                }
            `);
			t.fragmentShader = t.fragmentShader.replace("#include <transmission_fragment>", `

                    /*
                    material.transmission = transmission;
                    material.transmissionAlpha = 1.0;
                    material.thickness = thickness;
                    material.attenuationDistance = attenuationDistance;
                    material.attenuationColor = attenuationColor;
                    */

                    vec3 pos = vWorldPosition;
                    vec3 v = normalize( cameraPosition - pos );
                    vec3 n = inverseTransformDirection( normal, viewMatrix );

                    vec4 transmitted = vec4(0.0);

                    // custom chromatic aberration / threejs default refraction

                    if (uChromaticAberration > 0.0) {

                        float transmissionR, transmissionB, transmissionG;
                        float thickness_smear = uThickness * pow(roughnessFactor, 0.33);
                        vec4 noise = getNoise(tBlue, gl_FragCoord.xy, uBlueOffset);
                        vec4 noise2 = getNoise(tBlue, gl_FragCoord.xy + vec2(8.4, 9.6), uBlueOffset * + vec2(1.34, 34.32));

                        vec3 distortionNormal = roughnessFactor * roughnessFactor * 2.0 * normalize(noise2.xyz) + mousefrost * 0.025;
                        vec3 sampleNorm = normalize(n + distortionNormal);
                        float totalSamples = ${e}.0;

                        for (float i = 0.0; i < ${e}.0; i ++) {
                            transmissionR = getIBLVolumeRefraction2(
                                sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
                                pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, uThickness + thickness_smear * (i + noise.g) / totalSamples,
                                uAttenuationColor, uAttenuationDistance
                            ).r;
                            transmissionG = getIBLVolumeRefraction2(
                                sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
                                pos, modelMatrix, viewMatrix, projectionMatrix, material.ior  * (1.0 + uChromaticAberration * (i + noise.r) / totalSamples), uThickness + thickness_smear * (i + noise.r) / totalSamples,
                                uAttenuationColor, uAttenuationDistance
                            ).g;
                            transmissionB = getIBLVolumeRefraction2(
                                sampleNorm, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
                                pos, modelMatrix, viewMatrix, projectionMatrix, material.ior * (1.0 + 2.0 * uChromaticAberration * (i + noise.b) / totalSamples), uThickness + thickness_smear * (i + noise.b) / totalSamples,
                                uAttenuationColor, uAttenuationDistance
                            ).b;

                            transmitted.r += transmissionR;
                            transmitted.g += transmissionG;
                            transmitted.b += transmissionB;
                        }

                        transmitted /= ${e}.0;
                        transmitted.a = 1.0;
                    } else {

                        // three's default
                        transmitted = getIBLVolumeRefraction2(
                            n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
                            pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, uThickness,
                            uAttenuationColor, uAttenuationDistance
                        );
                    }

                    // material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
                    // totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
                    totalDiffuse = transmitted.rgb; // fix
                    totalDiffuse = clamp(totalDiffuse, vec3(0.0), vec3(1.0)); // fix
            `);
			t.vertexShader = t.vertexShader.replace("#include <uv_pars_vertex>", `attribute vec2 uv1; 
 varying vec2 vUv1; 
 varying vec3 vWorldPosition; 
 #include <uv_pars_vertex>`);
			t.vertexShader = t.vertexShader.replace("#include <uv_vertex>", `vUv1 = uv1; 
#include <uv_vertex>`);
			t.vertexShader = t.vertexShader.replace("#include <fog_vertex>", `#include <fog_vertex> 
 vWorldPosition = worldPosition.xyz;`);
			t.fragmentShader = t.fragmentShader.replace("#include <uv_pars_fragment>", `
                ${Ht}
                ${h_}
                varying vec2 vUv1;
                uniform sampler2D tMouseFrost;
                uniform sampler2D tTriangles;
                uniform vec3 uColorFrost;
                #include <uv_pars_fragment>
            `);
			t.fragmentShader = t.fragmentShader.replace("#include <clipping_planes_fragment>", `
                vec2 mousefrostdata = texture2D(tMouseFrost, vUv1).rg;
                float mousefrost = mousefrostdata.r;
                float mousefrostrim = mousefrostdata.g;
                #include <clipping_planes_fragment>
            `);
			t.fragmentShader = t.fragmentShader.replace("#include <roughnessmap_fragment>", `
                float roughnessFactor = roughness;
                roughnessFactor *= 1.0 - mousefrost; // new line

                #ifdef USE_ROUGHNESSMAP
                    vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
                    roughnessFactor *= texelRoughness.g;
                #endif
            `);
			t.fragmentShader = t.fragmentShader.replace("#include <normal_fragment_maps>", `
                #ifdef USE_NORMALMAP_OBJECTSPACE
                    normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals
                    #ifdef FLIP_SIDED
                        normal = - normal;
                    #endif
                    #ifdef DOUBLE_SIDED
                        normal = normal * faceDirection;
                    #endif

                    normal = normalize( normalMatrix * normal );
                #elif defined( USE_NORMALMAP_TANGENTSPACE )
                    vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
                    mapN.xy *= normalScale;
                    mapN.xy *= 1.0 - mousefrost; // new line
                    normal = normalize( tbn * mapN );
                #elif defined( USE_BUMPMAP )
                    normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
                #endif
            `);
			t.fragmentShader = t.fragmentShader.replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;", `
                totalEmissiveRadiance += mousefrostrim * uColorFrost;
                float triangles = texture2D(tTriangles, vNormalMapUv * (9.0 * min(1.0, uResolution.y / 1300.0))).r;
                totalEmissiveRadiance += triangles * mousefrostrim * 10.0;
                totalEmissiveRadiance += triangles * pow(mousefrost, 2.0);
                vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
                outgoingLight = clamp(outgoingLight, vec3(0.0), vec3(1.0));
            `);
		};
	}
}
const El = new b(), wp = new b(), Ep = new b(), Wh = new b(), Jx = new b();
class YL {
	constructor(e) {
		this.parent = e;
		this.ready = new Promise((t) => {
			this.isReady = t;
		});
		this.animationProgress = { value: 0 };
		this.isHiding = false;
		this.init();
	}
	async init() {
		const e = new ot(), t = new ga({
			color: "#ffffff",
			opacity: 1,
			transparent: true
		});
		t.depthTest = false;
		t.depthWrite = false;
		t.blending = pt;
		this.lineMesh = new yr(e, t);
		this.lineMesh.frustumCulled = false;
		this.lineMesh.visible = false;
		this.lineMesh.name = "title lines";
		this.lineMesh.renderOrder = 999;
		this.parent.scene.textsGroup.add(this.lineMesh);
		this.text = new Ui({
			font: "IBMPlexMono-Medium",
			text: this.parent.options.title.toUpperCase(),
			width: 1,
			align: "left",
			lineHeight: .8,
			size: .13
		}, {
			uniforms: {
				tMap: { value: le.load("../fonts/IBMPlexMono-Medium-datatexture.ktx2", "data") },
				uColor: { value: new Z("#ffffff") },
				uShow1: { value: 0 },
				uShow2: { value: 0 }
			},
			vertexShader: `
                ${Nt}
                ${Ue}

                attribute vec3 textWeights;
                uniform float uShow1;
                uniform float uShow2;

                varying vec2 vUv;
                varying float vAlpha;

                void main() {

                    float tr1 = falloff(textWeights.x, 0.0, 1.0, 0.1, clamp(uShow1, 0.0, 1.0));
                    float tr2 = falloff(textWeights.x, 0.0, 1.0, 1.0, clamp(uShow2, 0.0, 1.0));

                    vUv = uv;
                    vUv.x = mod(uv.x + 0.125 * mod(floor((1.0 - tr2) * 5.753), 8.0), 1.0);
                    vAlpha = tr1;

                    gl_Position = projectionMatrix * viewMatrix * billboardModelMatrix() * vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                ${ii}
                ${Ht}
                ${Ue}

                uniform sampler2D tMap;
                uniform vec3 uColor;

                varying vec2 vUv;
                varying float vAlpha;

                void main() {
                    vec2 uv = vUv;
                    float alpha = vAlpha;
                    alpha *= msdf(tMap, uv);
                    gl_FragColor = vec4(uColor, alpha);
                }
            `,
			depthWrite: false,
			depthTest: false,
			blending: pt
		});
		this.text.name = "title text";
		this.text.frustumCulled = false;
		this.text.visible = false;
		this.text.renderOrder = 999;
		this.parent.scene.textsGroup.add(this.text);
		await this.text.ready;
		this.isReady();
	}
	update(e, t) {
		if (1 - Math.abs(ie.fit(t, -1.6, .5, -1, 1)) === 0 ? this.lineMesh.visible && !this.isHiding && (this.isHiding = true, re.to(this.animationProgress, {
			value: 0,
			duration: .2,
			ease: "none",
			overwrite: true,
			onComplete: () => {
				this.lineMesh.visible = false;
				this.isHiding = false;
			}
		}), re.to(this.text.material.uniforms.uShow1, {
			value: 0,
			duration: .2,
			ease: "none",
			overwrite: true,
			onComplete: () => {
				this.text.visible = false;
			}
		})) : this.lineMesh.visible || (this.lineMesh.visible = true, this.text.visible = true, this.isHiding = false, re.to(this.animationProgress, {
			value: 1,
			duration: .2,
			ease: "none",
			overwrite: true
		}), re.to(this.text.material.uniforms.uShow1, {
			value: 1,
			duration: .4,
			ease: "none",
			overwrite: true
		}), re.fromTo(this.text.material.uniforms.uShow2, { value: 0 }, {
			value: 1,
			duration: .75,
			ease: "none",
			overwrite: true
		}), this.parent.texts.playBeep()), !this.lineMesh.visible) return;
		const n = this.parent.mesh.geometry.boundingBox;
		El.set(ie.mix(n.min.x, n.max.x, .35), ie.mix(n.max.y, n.min.y, .15), ie.mix(n.min.z, n.max.z, .93));
		El.applyMatrix4(this.parent.mesh.matrixWorld);
		const r = this.parent.scene._LEFT, a = this.parent.scene._UP;
		wp.copy(El).addScaledVector(r, -.3).addScaledVector(a, .3);
		Ep.copy(wp).addScaledVector(r, -.5);
		Wh.copy(El).lerp(wp, ie.fit(this.animationProgress.value, 0, .5, 0, 1));
		Jx.copy(Wh).lerp(Ep, ie.fit(this.animationProgress.value, .5, 1, 0, 1));
		this.lineMesh.geometry.setAttribute("position", new nt([
			...El,
			...Wh,
			...Wh,
			...Jx
		], 3));
		this.lineMesh.geometry.needsUpdate = true;
		this.text.scale.setScalar(Math.min(.8, .5 / (q.screen.h / 1300)));
		this.text.position.copy(Ep).addScaledVector(a, this.text.size.y * .5 * this.text.scale.y + .05);
	}
}
const Cl = new b(), Cp = new b(), jx = new b();
class qL {
	constructor(e) {
		this.parent = e;
		this.ready = new Promise((t) => {
			this.isReady = t;
		});
		this.animationProgress = { value: 0 };
		this.animating = false;
		this.init();
	}
	async init() {
		const e = new ot(), t = new ga({
			color: "#ffffff",
			opacity: 1,
			transparent: true
		});
		t.depthTest = false;
		t.depthWrite = false;
		t.blending = pt;
		this.lineMesh = new yr(e, t);
		this.lineMesh.frustumCulled = false;
		this.lineMesh.visible = false;
		this.lineMesh.name = "title lines";
		this.lineMesh.renderOrder = 999;
		this.parent.scene.textsGroup.add(this.lineMesh);
		const s = this.parent.options.interior.enabled;
		this.text = new Ui({
			font: "IBMPlexMono-Medium",
			text: `D ${this.parent.options.date.replaceAll("/", ".")}
${(s ? Be.click : Be.clickDisabled).toUpperCase()}`,
			width: 1,
			align: "right",
			lineHeight: .8,
			size: .115
		}, {
			uniforms: {
				tMap: { value: le.load("../fonts/IBMPlexMono-Medium-datatexture.ktx2", "data") },
				uColor: { value: new Z("#ffffff") },
				uShow1: { value: 0 },
				uShow2: { value: 0 }
			},
			vertexShader: `
                ${Nt}
                ${Ue}

                attribute vec3 textWeights;
                uniform float uShow1;
                uniform float uShow2;

                varying vec2 vUv;
                varying float vAlpha;

                void main() {

                    float tr1 = falloff(textWeights.x, 0.0, 1.0, 0.1, clamp(uShow1, 0.0, 1.0));
                    float tr2 = falloff(textWeights.x, 0.0, 1.0, 1.0, clamp(uShow2, 0.0, 1.0));

                    vUv = uv;
                    vUv.x = mod(uv.x + 0.125 * mod(floor((1.0 - tr2) * 5.753), 8.0), 1.0);
                    vAlpha = tr1;

                    gl_Position = projectionMatrix * viewMatrix * billboardModelMatrix() * vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                ${ii}
                ${Ht}
                ${Ue}

                uniform sampler2D tMap;
                uniform vec3 uColor;

                varying vec2 vUv;
                varying float vAlpha;

                void main() {
                    vec2 uv = vUv;
                    float alpha = vAlpha;
                    alpha *= msdf(tMap, uv);
                    gl_FragColor = vec4(uColor, alpha);
                }
            `,
			depthWrite: false,
			depthTest: false,
			blending: pt
		});
		this.text.name = "title text";
		this.text.frustumCulled = false;
		this.text.visible = false;
		this.text.renderOrder = 999;
		this.parent.scene.textsGroup.add(this.text);
		await this.text.ready;
		this.isReady();
	}
	update(e, t) {
		if (1 - Math.abs(ie.fit(t, -.6, 1.25, -1, 1)) === 0 ? this.lineMesh.visible && !this.isHiding && (this.isHiding = true, re.to(this.animationProgress, {
			value: 0,
			duration: .2,
			ease: "none",
			overwrite: true,
			onComplete: () => {
				this.lineMesh.visible = false;
				this.isHiding = false;
			}
		}), re.to(this.text.material.uniforms.uShow1, {
			value: 0,
			duration: .2,
			ease: "none",
			overwrite: true,
			onComplete: () => {
				this.text.visible = false;
			}
		})) : this.lineMesh.visible || (this.lineMesh.visible = true, this.text.visible = true, this.isHiding = false, re.to(this.animationProgress, {
			value: 1,
			duration: .2,
			ease: "none",
			overwrite: true
		}), re.to(this.text.material.uniforms.uShow1, {
			value: 1,
			duration: .4,
			ease: "none",
			overwrite: true
		}), re.fromTo(this.text.material.uniforms.uShow2, { value: 0 }, {
			value: 1,
			duration: .75,
			ease: "none",
			overwrite: true
		}), this.parent.texts.playBeep()), !this.lineMesh.visible) return;
		const n = this.parent.mesh.geometry.boundingBox;
		Cl.set(ie.mix(n.min.x, n.max.x, .7), ie.mix(n.max.y, n.min.y, .75), ie.mix(n.min.z, n.max.z, .95));
		Cl.applyMatrix4(this.parent.mesh.matrixWorld);
		const r = this.parent.scene._LEFT, a = this.parent.scene._UP;
		Cp.copy(Cl).addScaledVector(r, .7);
		jx.copy(Cl).lerp(Cp, ie.fit(this.animationProgress.value, 0, .5, 0, 1));
		this.lineMesh.geometry.setAttribute("position", new nt([...Cl, ...jx], 3));
		this.lineMesh.geometry.needsUpdate = true;
		this.text.scale.setScalar(Math.min(.8, .5 / (q.screen.h / 1300)));
		this.text.position.copy(Cp).addScaledVector(a, this.text.size.y * .5 * this.text.scale.y + .05);
	}
}
const Sp = new b(), Zx = new b();
class XL {
	constructor(e) {
		this.parent = e;
		this.ready = new Promise((t) => {
			this.isReady = t;
		});
		this.isHiding = false;
		this.targetTemp = e.options.temp;
		this.temp = this.targetTemp;
		this.random1 = Math.random();
		this.random2 = Math.random();
		this.init();
	}
	async init() {
		const e = new Ui({
			font: "IBMPlexMono-Medium",
			text: "TEMP",
			width: .75,
			align: "left",
			lineHeight: .8,
			size: .1
		}), t = new Ui({
			font: "IBMPlexMono-Medium",
			text: ".",
			width: .75,
			align: "left",
			lineHeight: .8,
			size: .1
		});
		await Promise.all([e.ready, t.ready]);
		const s = e.geometry.clone(), n = t.geometry.clone();
		[s, n].forEach((f) => {
			f.deleteAttribute("centr");
			f.deleteAttribute("lineWeights");
			f.deleteAttribute("textWeights");
			f.deleteAttribute("uvMask");
			f.setAttribute("isNum", new Ev(new Int32Array(new Array(f.attributes.position.count).fill(-1)), 1));
		});
		const r = [s], a = .045, o = new kt(.06, .06);
		o.deleteAttribute("normal");
		o.setAttribute("isNum", new Ev(new Int32Array(new Array(o.attributes.position.count).fill(1)), 1));
		o.scale(.77777, 1, 1);
		let l = .3, c = 0;
		for (let f = 0; f < 8; f++) {
			const p = o.clone();
			if (l += a, p.translate(l, .024 + c, 0), r.push(p), f === 1 || f === 5) {
				l += .025;
				const A = n.clone();
				A.translate(l, c, 0);
				r.push(A);
				l += .025;
			}
			if (f === 3) {
				c = -.1;
				l = .3;
				const A = o.clone();
				A.attributes.isNum.array.fill(-2);
				A.translate(l - .015, .024 + c, 0);
				r.push(A);
			}
		}
		const h = yE(r), d = [];
		for (let f = 0; f < h.attributes.position.count; f += 4) {
			const p = f / (h.attributes.position.count - 1);
			d.push(p, p, p, p);
		}
		h.setAttribute("textWeight", new nt(d, 1));
		const u = new fe({
			uniformsGroups: [he.UBO],
			uniforms: {
				tNums: { value: le.load("numbers-datatexture.ktx2", "data") },
				tMap: { value: le.load("../fonts/IBMPlexMono-Medium-datatexture.ktx2", "data") },
				uColor: { value: new Z("#ffffff") },
				uShow1: { value: 0 },
				uShow2: { value: 0 }
			},
			vertexShader: `
                //- edit
                ${ae}
                ${Nt}
                ${Ue}

                attribute int isNum;
                attribute float textWeight;

                uniform float uShow1;
                uniform float uShow2;

                varying vec2 vUv;
                flat varying int vIsNum;
                varying float vAlpha;
                varying float vAlpha2;

                void main() {
                    vIsNum = isNum;

                    float tr1 = falloff(textWeight, 0.0, 1.0, 0.1, clamp(uShow1, 0.0, 1.0));
                    float tr2 = falloff(textWeight, 0.0, 1.0, 1.0, clamp(uShow2, 0.0, 1.0));

                    vUv = uv;
                    if (isNum == -1) { // letters
                        vUv.x = mod(uv.x + 0.125 * mod(floor((1.0 - tr2) * 5.753), 8.0), 1.0);
                    }

                    vAlpha = tr1;
                    vAlpha2 = tr2;

                    gl_Position = projectionMatrix * viewMatrix * billboardModelMatrix() * vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                //- edit
                ${ae}
                ${ii}
                ${Zo}

                uniform sampler2D tNums;
                uniform sampler2D tMap;
                uniform vec3 uColor;

                flat varying int vIsNum;
                varying vec2 vUv;
                varying float vAlpha;
                varying float vAlpha2;

                void main() {
                    vec2 uv = vUv;

                    float alpha = vAlpha;

                    if (vIsNum == -1) { // letters
                        alpha *= msdf(tMap, uv);
                    } else if (vIsNum < -1) { // sign
                        // -2 negative, -3 positive,
                        vec2 signUV = abs(uv * 2.0 - 1.0);
                        alpha = aastep(signUV.y, 0.18) * aastep(signUV.x, 0.8);
                        if (vIsNum == -3) alpha = max(alpha, aastep(signUV.x, 0.2) * aastep(signUV.y, 0.7));
                        alpha *= step(0.99, vAlpha);
                    } else { // numbers
                        float numStep = 1.0 / 10.0;
                        uv = vec2(numStep * vUv.x + float(vIsNum) * numStep, vUv.y);
                        uv.x = uv.x + numStep * mod(floor((1.0 - vAlpha2) * 5.753), 8.0);
                        alpha *= msdf(tNums, uv);
                    }

                    gl_FragColor = vec4(uColor, alpha);
                }
            `,
			transparent: true,
			depthWrite: false,
			depthTest: false,
			blending: pt
		});
		this.mesh = new Ce(h, u);
		this.mesh.name = "temp numbers";
		this.mesh.frustumCulled = false;
		this.mesh.renderOrder = 999;
		this.mesh.visible = false;
		this.parent.scene.textsGroup.add(this.mesh);
		this.isReady();
	}
	update(e, t) {
		if (1 - Math.abs(ie.fit(t, -1.2, .5, -1, 1)) === 0 ? this.mesh.visible && !this.isHiding && (this.isHiding = true, re.to(this.mesh.material.uniforms.uShow1, {
			value: 0,
			duration: .2,
			ease: "none",
			overwrite: true,
			onComplete: () => {
				this.mesh.visible = false;
			}
		})) : this.mesh.visible || (this.mesh.visible = true, this.isHiding = false, re.to(this.mesh.material.uniforms.uShow1, {
			value: 1,
			duration: .4,
			ease: "none",
			overwrite: true
		}), re.fromTo(this.mesh.material.uniforms.uShow2, { value: 0 }, {
			value: 1,
			duration: .75,
			ease: "none",
			overwrite: true
		}), this.parent.texts.playBeep()), !this.mesh.visible) return;
		const n = this.parent.mesh.geometry.boundingBox;
		Sp.set(ie.mix(n.min.x, n.max.x, .7), ie.mix(n.max.y, n.min.y, .15), ie.mix(n.min.z, n.max.z, .93));
		Sp.applyMatrix4(this.parent.mesh.matrixWorld);
		const r = this.parent.scene._LEFT;
		Zx.copy(Sp).addScaledVector(r, .3);
		this.mesh.scale.setScalar(Math.min(.8, .5 / (q.screen.h / 1300)));
		this.mesh.position.copy(Zx);
		this.temp = this.targetTemp + Math.sin(Fe.time * .05 + this.random1) * 2;
		const a = this.temp.toFixed(2).split(".");
		this.temp >= 0 && (a[0] = `+${a[0]}`);
		a[0].length === 2 && (a[0] = `${a[0][0]}0${a[0][1]}`);
		const o = [...a[0], ...a[1]], c = (this.temp * 1.8 + 32).toFixed(2).split(".");
		c[0].length === 1 && (a[0] = `0${c[0]}`);
		const h = [...c[0], ...c[1]], d = this.mesh.geometry.attributes.isNum.array;
		[
			4,
			5,
			7,
			8
		].forEach((u, f) => {
			const p = Number(h[f]);
			for (let A = 0; A < 4; A++) d[u * 4 + A] = p;
		});
		[
			10,
			11,
			13,
			14
		].forEach((u, f) => {
			const p = Number(o[f + 1]);
			for (let A = 0; A < 4; A++) d[u * 4 + A] = p;
		});
		[9].forEach((u, f) => {
			const p = this.temp < 0 ? -2 : -3;
			for (let A = 0; A < 4; A++) d[u * 4 + A] = p;
		});
		this.mesh.geometry.attributes.isNum.needsUpdate = true;
	}
}
class KL {
	constructor(e) {
		this.parent = e;
		this.lastBeepPlayed = 0;
		this.ready = new Promise((t) => {
			this.isReady = t;
		});
		this.init();
	}
	async init() {
		await Promise.all([
			this.titleLine(),
			this.typeDate(),
			this.temp()
		]);
		this.isReady();
	}
	titleLine() {
		return this.title = new YL(this.parent), this.title.ready;
	}
	typeDate() {
		return this.typedate = new qL(this.parent), this.typedate.ready;
	}
	temp() {
		return this.temp = new XL(this.parent), this.temp.ready;
	}
	playBeep() {
		if (!(Fe.time - this.lastBeepPlayed < .4)) switch (this.lastBeepPlayed = Fe.time, Math.floor(Math.random() * 3)) {
			case 0:
				Q.emit("webgl_play_audio", "beeps");
				break;
			case 1:
				Q.emit("webgl_play_audio", "beeps2");
				break;
			case 2:
				Q.emit("webgl_play_audio", "beeps3");
				break;
		}
	}
	update(e, t, s) {
		[
			this.title,
			this.typedate,
			this.temp
		].forEach((n) => n.update(t, s));
	}
}
class JL extends fe {
	constructor() {
		super({
			uniformsGroups: [he.UBO],
			uniforms: {
				tBuffer: { value: null },
				tAdvect: { value: le.load("cubes/advect.png", "colordata-repeat") },
				uSplatCoords: { value: new H() },
				uSplatPrevCoords: { value: new H() },
				uSplatRadius: { value: 0 }
			},
			vertexShader: `
                ${ae}

                varying vec2 vUv;

                void main() {
                    vUv = uv;
                    gl_Position = vec4( position, 1.0 );
                }
            `,
			fragmentShader: `
                ${ae}
                ${Ht}

                const float aspectRatio = 1.0;
                float line(vec2 uv, vec2 point1, vec2 point2) {
                    vec2 pa = uv - point1, ba = point2 - point1;
                    pa.x *= aspectRatio;
                    ba.x *= aspectRatio;
                    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
                    return length(pa - ba * h);
                }

                float cubicIn(float t) { return t * t * t; }

                varying vec2 vUv;

                uniform sampler2D tBuffer;
                uniform sampler2D tAdvect;
                uniform vec2 uSplatCoords;
                uniform vec2 uSplatPrevCoords;
                uniform float uSplatRadius;

                void main() {
                    vec2 uv = vUv;

                    float resolution = float(textureSize(tBuffer, 0));
                    vec2 invResolution = 1.0 / vec2(resolution);

                    // advect by noise
                    vec2 noiseUv = vUv;
                    vec2 advect = (texture2D(tAdvect, noiseUv * 3.0).xy * 2.0 - 1.0) * 1.0;
                    uv += advect * invResolution;

                    // wave propagation
                    float wavespeed = 1.0;
                    vec2 offset = invResolution * wavespeed;
                    float l = texture2D(tBuffer, uv - vec2(offset.x, 0.0)).r;
                    float r = texture2D(tBuffer, uv + vec2(offset.x, 0.0)).r;
                    float t = texture2D(tBuffer, uv + vec2(0.0, offset.y)).r;
                    float b = texture2D(tBuffer, uv - vec2(0.0, offset.y)).r;
                    float nextVal = max(max(max(l, r), t), b);

                    // mouse line splat
                    float radius = 0.05 * smoothstep(0.1, 1.0, uSplatRadius);
                    float splat = cubicIn(clamp(1.0 - line(vUv, uSplatPrevCoords.xy, uSplatCoords.xy) / radius, 0.0, 1.0));
                    nextVal += splat;

                    // damping and clamp
                    nextVal *= 0.985;
                    nextVal = min(nextVal, 1.0);

                    float rim = nextVal - texture2D(tBuffer, uv).r;

                    gl_FragColor = vec4(nextVal, rim, 0.0, 1.0);
                }
            `,
			depthTest: false
		});
	}
}
class jL {
	constructor(e, t = {}) {
		this.parent = e;
		this.options = {
			width: 512,
			height: 512,
			...t
		};
		const s = new vt(this.options.width, this.options.height, {
			type: Mi,
			depthBuffer: false
		});
		if (this.rts = [s, s.clone()], this.finalRT = s, this.fsQuad = new wg(new JL()), this.renderer = he.renderer.webgl, this.interaction = new Er({
			camera: this.parent.scene.camera,
			meshes: [this.parent.mesh],
			onMove: this.onMouseMove,
			onHover: this.onMouseHover,
			onClick: this.onMouseClick,
			hoverCursor: true,
			ctx: this
		}), !!this.parent.options.interior.enabled || (this.interaction.enable = () => {}, this.interaction.disable = () => {}), this.interaction._raycaster.firstHitOnly = true, this.splatPosition = new H(), this.splatLastPosition = new H(), this.splatLastMoveTime = 0, this.splatLastRenderTime = 0, this.splatTargetVelocity = 0, this.splatVelocity = 0, this.splatHovered = false, this.soundVelocity = 0, this.update(), this.debug = false, this.debug && !e.__debugAdded) {
			e.__debugAdded = true;
			const r = new kt(2, 2), a = new fe({
				uniforms: { tBuffer: { value: null } },
				vertexShader: `
                varying vec2 vUv;

                void main() {
                    vUv = uv;
                    vec3 pos = position * 0.25 - 0.75;
                    gl_Position = vec4(pos, 1.0);
                }
            `,
				fragmentShader: `
                varying vec2 vUv;

                uniform sampler2D tBuffer;
                void main() {
                    vec3 color = texture2D(tBuffer, vUv).rgb;
                    gl_FragColor = vec4(color, 1.0);
                }
            `,
				depthTest: false,
				transparent: true
			});
			this.debugMesh = new Ce(r, a);
			this.debugMesh.renderOrder = 1e3;
			this.debugMesh.frustumCulled = false;
			this.parent.scene.add(this.debugMesh);
		}
	}
	onMouseMove(e) {
		const t = e.interactions[0];
		if (!t) return;
		const s = t.uv1;
		this.splatPosition.copy(s);
	}
	onMouseHover(e) {
		this.splatHovered = true;
	}
	onMouseClick(e) {
		q.devScene || (this.interaction.disable(), Q.emit("webgl_switch_scene", `portfolio/${this.parent.options.hash}`));
	}
	update() {
		if (Fe.time - this.splatLastRenderTime < .015) return;
		this.splatLastRenderTime = Fe.time;
		let e = this.splatPosition.distanceTo(this.splatLastPosition);
		const t = Fe.time - this.splatLastMoveTime;
		e > 0 && (this.splatLastMoveTime = Fe.time);
		(t > .15 || this.splatHovered || e > .3) && (this.splatLastPosition.copy(this.splatPosition), this.splatTargetVelocity = 0, this.soundVelocity = 0, e = 0);
		this.splatHovered = false;
		this.splatTargetVelocity += e * 6;
		this.splatTargetVelocity *= .88;
		this.splatTargetVelocity = ie.clamp(this.splatTargetVelocity, 0, 1);
		this.splatVelocity = ie.lerp(this.splatVelocity, ie.ease(this.splatTargetVelocity, "power4.out"), .1);
		this.soundVelocity += e * 4;
		this.soundVelocity *= .98;
		this.soundVelocity = ie.clamp(this.soundVelocity, 0, 1);
		this.fsQuad.material.uniforms.uSplatCoords.value.copy(this.splatPosition);
		this.fsQuad.material.uniforms.uSplatPrevCoords.value.copy(this.splatLastPosition);
		this.fsQuad.material.uniforms.uSplatRadius.value = this.splatVelocity;
		this.splatLastPosition.copy(this.splatPosition);
		const s = this.renderer.getRenderTarget();
		this.fsQuad.material.uniforms.tBuffer.value = this.finalRT.texture;
		this.finalRT = this.finalRT === this.rts[0] ? this.rts[1] : this.rts[0];
		this.renderer.setRenderTarget(this.finalRT);
		this.fsQuad.render(this.renderer);
		this.renderer.setRenderTarget(s);
		this.debug && (this.debugMesh.material.uniforms.tBuffer.value = this.finalRT.texture);
	}
}
const Mp = new b();
class ZL {
	constructor(e) {
		this.parent = e;
		this.scene = this.parent.scene;
		this.ready = new Promise((t) => {
			this.isReady = t;
		});
		this.init();
	}
	init() {
		const e = new ot();
		e.setAttribute("position", new nt(new Float32Array(this.parent.maxPlexusPoints * 3), 3));
		e.setAttribute("progress", new nt(new Float32Array(this.parent.maxPlexusPoints), 1));
		const t = new fe({
			uniformsGroups: [he.UBO],
			uniforms: {
				uColor: { value: new Z("#666666") },
				uSize: { value: 50 },
				uHover: { value: 0 }
			},
			vertexShader: `
                //- edit
                ${ae}
                ${Rc}

                attribute float progress;
                uniform float uSize;
                uniform float uHover;

                flat varying float vProgress;
                varying vec3 wPos;

                void main() {
                    vProgress = progress;

                    vec3 pos = position;
                    wPos = pos;

                    float size = uSize * progress * uHover;
                    vec4 viewPos = modelViewMatrix * vec4(pos, 1.0);

                    gl_Position = projectionMatrix * viewPos;
                    gl_PointSize = size / length(viewPos.xyz) * (resolution.y / 1300.0);
                }
            `,
			fragmentShader: `
                //- edit
                ${ae}
                ${Zo}
                ${Cr}

                uniform vec3 uColor;

                flat varying float vProgress;
                varying vec3 wPos;

                void main() {
                    if (vProgress < 0.001) discard;
                    vec2 uv = rotateUV(gl_PointCoord.xy, mix(1.3, 0.0, vProgress));
                    uv = uv * 2.0 - 1.0;

                    const float size = 0.1;
                    float shape = 1.0 - aastep(size, abs(uv.x)) * aastep(size, abs(uv.y));
                    if (shape < 0.001) discard;

                    vec3 col = mix(vec3(0.0), uColor, smoothstep(0.75, 1.5, length(wPos)));
                    gl_FragColor = vec4(col, 1.0);
                }
            `,
			depthWrite: false,
			depthTest: true,
			transparent: false,
			blending: pt
		});
		this.mesh = new Fn(e, t);
		this.mesh.frustumCulled = false;
		this.mesh.name = "plexus points";
		this.mesh.renderOrder = 20;
		this.parent.group.add(this.mesh);
		this.hoverTimeline = re.timeline({ paused: true });
		this.hoverTimeline.fromTo(t.uniforms.uHover, { value: 1 }, {
			value: 0,
			duration: .35
		});
		this.isReady();
	}
	update() {
		let e = 0;
		for (let t = 0; t < this.mesh.geometry.attributes.position.count; t++) {
			const s = this.parent.currentPoints[t];
			Mp.set(0, 0, 0);
			let n = 0;
			s && (Mp.copy(s.position), n = s._displayVar);
			this.mesh.geometry.attributes.position.set(Mp.toArray(), t * 3);
			this.mesh.geometry.attributes.progress.array[t] = n;
			e = Math.max(e, n);
		}
		e > 0 ? (this.mesh.visible = true, ["position", "progress"].forEach((t) => {
			this.mesh.geometry.attributes[t].needsUpdate = true;
		})) : this.mesh.visible = false;
	}
	click() {
		this.hoverTimeline.play(0);
	}
	resetClick() {
		this.hoverTimeline.pause().progress(0);
	}
}
var _a = `#define sinlayer(frX, frY, frZ) val += sin(dot(p, vec3(frX, frY, frZ)));
float sinenoise1(vec3 p){float val=0.0;sinlayer(1.5,3.4598,1.234);sinlayer(3.12,-3.234,4.221);sinlayer(0.355,2.3,-1.375);sinlayer(-0.156,-3.34,-0.4566);sinlayer(-4.1235,-0.485,-1.45);sinlayer(2.54,-0.879,-2.123);return val/6.0;}`;
const Sl = new b(), Ml = new b();
class $L {
	constructor(e) {
		this.parent = e;
		this.scene = this.parent.scene;
		this.maxLines = this.parent.maxPlexusPoints * this.parent.maxConnectionsPerPoint;
		this.ready = new Promise((t) => {
			this.isReady = t;
		});
		this.init();
	}
	init() {
		const e = new ot();
		e.setAttribute("position", new nt(new Float32Array(this.maxLines * 2 * 3), 3));
		const t = new fe({
			uniformsGroups: [he.UBO],
			uniforms: {
				uColor: { value: new Z("#7f7f7f") },
				uHoverAnimation: { value: false },
				uHoverMix: { value: 0 }
			},
			vertexShader: `
                varying vec3 wPos;

                void main() {
                    vec3 pos = position;
                    wPos = pos;
                    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
                    gl_Position = projectionMatrix * viewMatrix * worldPos;
                }
            `,
			fragmentShader: `
                uniform vec3 uColor;
                uniform bool uHoverAnimation;
                uniform float uHoverMix;

                varying vec3 wPos;

                ${ae}
                ${Ue}
                ${h_}
                ${_a}

                void main() {
                    vec3 col = mix(vec3(0.0), uColor, smoothstep(0.75, 1.5, length(wPos)));

                    float n1 = sinenoise1(wPos * 10.1 + vec3(0.0, 0.0, 0.0)) * 0.5 + 0.5;

                    if (uHoverAnimation) {
                        // hovermix goes from -1 to 0
                        col = mix(col, vec3(uHoverMix < 0.0 ? 0.0 : 0.3), abs(uHoverMix));
                    }

                    col = mix(vec3(0.0), col, smoothstep(0.4, 0.5, n1));

                    gl_FragColor = vec4(col, 1.0);
                }
            `,
			depthWrite: false,
			depthTest: true,
			blending: pt
		});
		this.mesh = new yr(e, t);
		this.mesh.frustumCulled = false;
		this.mesh.name = "plexus lines";
		this.mesh.renderOrder = 20;
		this.parent.group.add(this.mesh);
		this.hoverTimeline = re.timeline({ paused: true });
		this.hoverTimeline.fromTo(t.uniforms.uHoverMix, { value: 0 }, {
			value: 1,
			duration: .075,
			ease: "none"
		});
		this.hoverTimeline.fromTo(t.uniforms.uHoverMix, { value: -1 }, {
			value: 1,
			duration: .075,
			ease: "none"
		});
		this.hoverTimeline.fromTo(t.uniforms.uHoverMix, { value: -1 }, {
			value: 1,
			duration: .075,
			ease: "none"
		});
		this.hoverTimeline.fromTo(t.uniforms.uHoverMix, { value: 1 }, {
			value: -1,
			duration: .25,
			ease: "power2.out"
		});
		this.isReady();
	}
	update() {
		let e = 0;
		for (let t = 0; t < this.maxLines; t++) {
			Sl.set(0, 0, 0);
			Ml.set(0, 0, 0);
			const s = this.parent.connections[t];
			s && (Sl.copy(s.pt1.position), Ml.lerpVectors(s.pt1.position, s.pt2.position, s.progress), e = Math.max(e, s.progress));
			this.mesh.geometry.attributes.position.setXYZ(t * 2, Sl.x, Sl.y, Sl.z);
			this.mesh.geometry.attributes.position.setXYZ(t * 2 + 1, Ml.x, Ml.y, Ml.z);
		}
		e > 0 ? (this.mesh.visible = true, this.mesh.geometry.attributes.position.needsUpdate = true) : this.mesh.visible = false;
	}
	click() {
		this.mesh.material.uniforms.uHoverAnimation.value = true;
		this.hoverTimeline.play(0);
	}
	resetClick() {
		this.mesh.material.uniforms.uHoverAnimation.value = false;
	}
}
const eF = (i) => i - Math.floor(i), tF = (i, e) => eF((i + e) / (2 * e)) * 2 * e - e;
function iF(i) {
	for (let e = i.length - 1; e > 0; e--) {
		const t = Math.floor(Math.random() * (e + 1));
		[i[e], i[t]] = [i[t], i[e]];
	}
}
class sF {
	constructor(e) {
		this.parent = e;
		this.scene = this.parent.scene;
		this.ready = new Promise((t) => {
			this.isReady = t;
		});
		this.group = new Gi();
		this.group.name = "plexus";
		this.group.position.y = this.parent.position.y;
		this.scene.add(this.group);
		this.totalPlexusPoints = 18;
		this.maxPlexusPoints = this.totalPlexusPoints;
		this.maxConnectionsPerPoint = 3;
		this.radius = this.parent.mesh.geometry.boundingSphere.radius * .9;
		this.treadmillDist = 3;
		this.plexusPoints = [];
		this.currentPoints = [];
		this.connections = [];
		this.connectTime = .35;
		this.init();
	}
	async init() {
		for (let e = 0; e < this.totalPlexusPoints; e++) {
			const t = new It(), s = Math.random() * ie.TWO_PI, n = ie.fit(Math.random(), 0, 1, .8, 1) * this.radius;
			t.position.set(Math.cos(s) * n, Math.random() * this.treadmillDist, Math.sin(s) * n);
			t.originalAngle = s;
			t.originalRadius = n;
			t.originalPosition = t.position.clone();
			t._hasTreadmilled = false;
			t._pieceIndex = e;
			t.__rand = Math.random();
			t._displayVar = 0;
			t._shown = false;
			t._canConnect = false;
			t._connections = new Set();
			this.plexusPoints.push(t);
		}
		this.pointMesh = new ZL(this);
		this.linesMesh = new $L(this);
		await Promise.all([this.pointMesh.ready, this.linesMesh.ready]);
		this.isReady();
	}
	update(e, t, s) {
		const n = Math.abs(s) < 1.25, r = this.treadmillDist * .5, a = this.treadmillDist * .5 * .75;
		this.plexusPoints.forEach((o) => {
			const l = o.originalAngle + (o.__rand - .5) * .5 * Fe.time, c = o.position.y;
			o.position.set(Math.cos(l) * o.originalRadius + .1 * Math.sin(Fe.time * .5 + o.__rand * 2.324), tF(o.originalPosition.y + o.__rand * Fe.time * .25, r), Math.sin(l) * o.originalRadius + .1 * Math.sin(Fe.time * .5 + o.__rand * 9.564));
			const h = Math.abs(c - o.position.y) > r;
			o._canConnect = n && Math.abs(o.position.y) < a && !h;
		});
		this.plexusPoints.forEach((o, l) => {
			!o._canConnect && o._connections.size > 0 && this.connections.filter((h) => (h.pt1 === o || h.pt2 === o) && !h.removing).forEach((h) => {
				h.removing = true;
				re.to(h, {
					progress: 0,
					overwrite: true,
					ease: "none",
					duration: this.connectTime,
					onComplete: () => {
						this.connections.splice(this.connections.indexOf(h), 1);
						h.pt1._connections.delete(h.pt2);
						h.pt2._connections.delete(h.pt1);
					}
				});
			});
		});
		this.currentPoints.forEach((o) => {
			if (this.connections.filter((l) => (l.pt1 === o || l.pt2 === o) && !l.removing).length > 0) {
				if (o._shown) return;
				o._shown = true;
				re.to(o, {
					_displayVar: 1,
					overwrite: true,
					ease: "none",
					duration: this.connectTime
				});
			} else {
				if (!o._shown) return;
				o._shown = false;
				re.to(o, {
					_displayVar: 0,
					ease: "none",
					duration: this.connectTime,
					overwrite: true,
					onComplete: () => {
						this.connections.filter((l) => (l.pt1 === o || l.pt2 === o) && !l.removing).length === 0 && this.currentPoints.splice(this.currentPoints.indexOf(o), 1);
					}
				});
			}
		});
		for (let o = 0; o < this.plexusPoints.length; o++) {
			const l = this.plexusPoints[o];
			if (!l._canConnect || l._connections.size === this.maxConnectionsPerPoint) continue;
			const c = [];
			for (let h = 0; h < this.plexusPoints.length; h++) {
				const d = this.plexusPoints[h];
				if (d === l || !d._canConnect || d._connections.size === this.maxConnectionsPerPoint || l._connections.has(d)) continue;
				const u = l.position.distanceTo(d.position);
				u < this.treadmillDist && c.push({
					distance: u,
					pt: d
				});
			}
			for (iF(c); c.length > 0 && l._connections.size < this.maxConnectionsPerPoint;) {
				const h = c.shift(), d = !this.currentPoints.includes(l), u = !this.currentPoints.includes(h.pt), f = (d ? 1 : 0) + (u ? 1 : 0);
				if (this.currentPoints.length + f > this.maxPlexusPoints) continue;
				d && this.currentPoints.push(l);
				u && this.currentPoints.push(h.pt);
				const p = {
					pt1: l,
					pt2: h.pt,
					progress: 0,
					removing: false
				};
				re.to(p, {
					progress: 1,
					ease: "none",
					duration: this.connectTime
				});
				this.connections.push(p);
				l._connections.add(h.pt);
				h.pt._connections.add(l);
			}
			if (this.currentPoints.length === this.maxPlexusPoints) break;
		}
		this.pointMesh.update();
		this.linesMesh.update();
		this.group.rotation.copy(this.parent.rotation);
	}
	click() {
		this.linesMesh.click();
		this.pointMesh.click();
	}
	resetClick() {
		this.linesMesh.resetClick();
		this.pointMesh.resetClick();
	}
}
class bE extends Ce {}
bE.prototype.raycast = VL;
class nF extends Gi {
	constructor(e, t) {
		super();
		this.scene = e;
		this.options = {
			index: 0,
			obj: "cube3",
			innerobject: "pudgy",
			centeredProgress: 0,
			scrollPosition: 0,
			rand: Math.random(),
			...t
		};
		this.name = `group${this.options.index} `;
		this.position.y = this.options.scrollPosition;
		this.additionalRotationAmount = { value: 1 };
		this.ready = new Promise((s) => {
			this.isReady = s;
		});
		this.init();
	}
	async init() {
		const [e, t] = await Promise.all([zt.load(`cubes/${this.options.obj}.drc`), zt.load(`${this.options.innerobject}.drc`)]);
		this.mesh = new bE(e, new WL(3));
		this.mesh.name = `cube${this.options.index} `;
		this.mesh.renderOrder = 3;
		this.mesh.geometry.computeBoundingBox();
		this.mesh.geometry.computeBoundingSphere();
		this.mesh.geometry.boundsTree = new bg(this.mesh.geometry);
		this.add(this.mesh);
		[this.mesh].forEach((s) => {
			s.material.color.setStyle("#e0e8ef");
			s.material.roughnessMap = le.load(`cubes/${this.options.obj}_roughness.ktx2`);
			s.material.roughness = .65;
			s.material.envMap = this.scene.envmap;
			s.material.envMapIntensity = .91;
			s.material.envMapRotation.y = Math.PI;
			s.material.normalMap = le.load(`cubes/${this.options.obj}_normal.ktx2`);
			s.material.normalScale.set(1, 1);
			s.material.ior = 1.18;
			s.material.reflectivity = .3;
			s.material.transmission = 0;
		});
		this.mouseFrost = new jL(this, {});
		this.mesh3 = new Ce(t, new or({ map: le.load(`cubes/${this.options.innerobject}_color.ktx2`) }));
		this.mesh3.name = `${this.options.innerobject + this.options.index} `;
		this.mesh3.renderOrder = 10;
		this.add(this.mesh3);
		this.mesh.onBeforeRender = () => {
			this.mesh.material.side === es && (this.mouseFrost.update(), this.mesh.material.uniforms.tMouseFrost.value = this.mouseFrost.finalRT.texture);
		};
		this.mesh2 = new Ce(new kt(2.5, 3.5), new fe({
			uniformsGroups: [he.UBO],
			uniforms: {
				tTexture1: { value: le.load("wind_noise.ktx2", "srgb-repeat") },
				uColor1: { value: new Z("#886a3d") },
				uProgress: { value: 100 }
			},
			vertexShader: `
                ${Nt}

                uniform sampler2D tTexture1;
                varying vec2 vUv;

                void main() {
                    vUv = uv;
                    vec3 pos = position;
                    gl_Position = projectionMatrix * viewMatrix * (billboardModelMatrix() * vec4(position, 1.0));
                }
            `,
			fragmentShader: `
                layout(location = 1) out highp vec4 gInfo;

                ${ae}

                varying vec2 vUv;

                uniform sampler2D tTexture1;
                uniform float uProgress;

                void main() {
                    vec2 uv = vUv;
                    vec2 st = uv;
                    st.y *= 0.75;
                    st *= 1.5;
                    float t = time * 0.075;
                    vec2 offset = vec2(0.0, t);
                    float noise = texture2D(tTexture1, st + offset).r;
                    noise *= texture2D(tTexture1, st * 0.5 + offset).r;
                    float grad = 1.0 - clamp(length(vUv - 0.5) * 2.0, 0.0, 1.0);
                    noise *= grad;
                    noise *= length(vUv - 0.5);
                    noise = noise * 6.5;

                    // fade by scroll distance
                    float scrollDist = clamp(1.0 - abs(uProgress) * 20.0, 0.0, 1.0);
                    noise *= scrollDist;

                    vec3 color = vec3(1.0);
                    float alpha = noise;
                    gl_FragColor = vec4(color, alpha);
                }
            `,
			transparent: true,
			depthTest: false,
			depthWrite: false
		}));
		this.mesh2.name = `smoke${this.options.index}`;
		this.mesh2.renderOrder = 15;
		this.mesh2.position.y = -.35;
		this.add(this.mesh2);
		this.plexus = new sF(this);
		this.texts = new KL(this);
		await Promise.all([this.texts.ready, this.plexus.ready]);
		this.scene.add(this);
		this.isReady();
	}
	update(e, t, s) {
		var w;
		this.mesh.material.uniforms.uBlueOffset.value.set(Math.random(), Math.random());
		this.mesh.material.uniforms.uResolution.value.copy(he.uniforms.resolution.value);
		const n = this.options.centeredProgress - e, r = this.options.scrollPosition - t, a = n, o = (s + this.scene.cubes[0].options.rand) * 242.45353 % 1 < .5 ? -1 : 1, l = o, c = -o, h = o, d = ie.fit(this.options.rand * 12.3423 % 1, 0, 1, .1, .2), u = ie.fit(this.options.rand * 123.5343 % 1, 0, 1, .1, .3), f = ie.fit(this.options.rand * 54.654 % 1, 0, 1, .1, .25), p = 11 * l * (1 - d), A = 14 * c * (1 - u), m = 6 * h * (1 - f), g = .3, x = .1 * this.additionalRotationAmount.value, v = Math.sin(Fe.time * g + this.options.rand * 12.423) * x * Math.sign(this.options.rand - .5), y = Math.sin(Fe.time * g + this.options.rand * 42.987) * x * Math.sign(this.options.rand - .5), S = Math.sin(Fe.time * g + this.options.rand * 2.53) * x * Math.sign(this.options.rand - .5);
		this.rotation.y = p * a + v;
		this.rotation.x = A * a + y;
		this.rotation.z = m * a + S;
		this.mesh2.material.uniforms.uProgress.value = a;
		this.texts.update(s, n, r);
		this.plexus.update(s, n, r);
		(w = this.scene.controller) != null && w.isDetailOpen ? this.mouseFrost.interaction.disable() : Math.abs(r) < 2 ? this.mouseFrost.interaction.enable() : this.mouseFrost.interaction.disable();
	}
}
class rF {
	constructor(e) {
		this.scene = e;
		this.ready = new Promise((t) => {
			this.isReady = t;
		});
		this.init();
	}
	async init() {
		const e = await zt.load("cubes/background_shapes.drc"), t = new fe({
			uniformsGroups: [he.UBO],
			uniforms: {
				tMap: { value: le.load("shapes_blurred.ktx2", "srgb") },
				uProgress: { value: .5 },
				uAlpha: { value: 1 }
			},
			vertexShader: `
                //- edit
                ${ae}

                attribute vec3 color;
                attribute vec3 centr;
                attribute float primrand;

                varying vec2 vUv;
                varying vec3 vPos;

                uniform sampler2D tNoise;
                uniform float uProgress;

                mat4 rotation3D(vec3 axis, float angle) {
                    axis = normalize(axis);
                    float s = sin(angle);
                    float c = cos(angle);
                    float oc = 1.0 - c;

                    return mat4(oc * axis.x * axis.x + c, oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,  0.0,
                                oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c, oc * axis.y * axis.z - axis.x * s,  0.0,
                                oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c,  0.0,
                                0.0, 0.0, 0.0, 1.0);
                }

                void main() {
                    vUv = uv;
                    vPos = position;

                    // construct a static viewMatrix, to ignore camera position
                    mat4 viewMatrixCopy = viewMatrix;
                    viewMatrixCopy[0] = vec4(1.0, 0.0, 0.0, 0.0);
                    viewMatrixCopy[1] = vec4(0.0, 1.0, 0.0, 0.0);
                    viewMatrixCopy[2] = vec4(0.0, 0.0, 1.0, 0.0);
                    viewMatrixCopy[3] = vec4(0.0, 0.0, -5.0, 1.0);

                    // rotate with scroll
                    vec3 customPos = position;
                    customPos -= centr;
                    customPos = (rotation3D(vec3(0.0, 0.0, 1.0), uProgress * 5.0 * mix(0.1, 0.5, primrand) + time * 0.2 * primrand) * vec4(customPos, 1.0)).xyz;
                    // responsive x offset
                    vec3 offset = centr * vec3(clamp(aspect * 0.5, 0.65, 1.0), 1.0, 1.0);
                    offset.y -= 5.0;
                    customPos += offset;

                    // translate with scroll
                    customPos.y += uProgress * 10.0;

                    gl_Position = projectionMatrix * viewMatrixCopy * modelMatrix * vec4(customPos, 1.0);

                }
            `,
			fragmentShader: `
                //- edit
                ${ae}
                ${Ue}

                varying vec2 vUv;
                varying vec3 vPos;

                uniform sampler2D tMap;

                uniform float uProgress;
                uniform float uAlpha;

                void main() {
                    vec3 color = vec3(1.0);
                    float alpha = texture2D(tMap, vUv).r;

                    // idle animation
                    float idleAnimation = sin((vPos.x + vPos.y) * 5.0 + time * 3.0) * 0.5 + 0.5;
                    idleAnimation *= cos(vPos.y * 10.0 + alpha * 3.0 + time * 2.0) * 0.5 + 0.5;
                    idleAnimation *= sin(vPos.y * 2.0 + time * 2.0) * 0.5 + 0.5;
                    alpha = idleAnimation * 0.9 * alpha + 0.1 * alpha;
                    alpha *= 0.65;

                    gl_FragColor = vec4(color, alpha);
                }
            `,
			transparent: true,
			blending: pt
		});
		this.mesh = new Ce(e, t);
		this.mesh.name = "background_shapes";
		this.mesh.renderOrder = 9;
		this.mesh.frustumCulled = false;
		this.mesh.matrixAutoUpdate = false;
		this.mesh.receiveShadow = false;
		this.scene.add(this.mesh);
		this.isReady();
	}
	update(e) {
		this.mesh.material.uniforms.uProgress.value = e;
	}
}
const bp = new b();
class aF extends Jo {
	constructor(e = {}) {
		super({ orbit: false });
		this.options = {
			cubes: Be.cubes,
			verticalOffset: -5.75
		};
		q.devScene && (this.options.cubes = this.options.cubes.slice(0, 1), this.options.verticalOffset = 0);
		this.controller = e.mainController;
		this.progress = 0;
		this.height = this.options.cubes.length;
		this._isSceneVisible = false;
		this._bgTex = le.load("cubes/bg.png", "srgb");
		this._transmissionRT = new vt(2, 2, {
			generateMipmaps: true,
			type: Mi,
			minFilter: Qs,
			samples: 0
		});
		this.cubes = [];
		this._UP = new b();
		this._LEFT = new b();
		this.cameraZoom = { value: 0 };
		this._shardVolume = 0;
		this.init();
	}
	get isSceneVisible() {
		return this._isSceneVisible;
	}
	set isSceneVisible(e) {
		const t = this._isSceneVisible !== e;
		this._isSceneVisible = e;
		t && (e ? this.cubes.forEach((s) => {
			s.options.rand = Math.random();
		}) : (this._shardVolume = 0, Q.emit("webgl_set_audio_volume", "shard", this._shardVolume)));
	}
	async init() {
		this.cameraOptions();
		this.renderOptions();
		await Promise.all([
			this.createEnvironmentMap(),
			this.createBg(),
			this.createBlurryText(),
			this.createBackgroundShapes()
		]);
		this.textsGroup = new Gi();
		this.textsGroup.name = "texts";
		this.add(this.textsGroup);
		await Promise.all(this.options.cubes.map((e, t) => this.createCube(e, t)));
		this.resize();
		Q.on("resize", this.resize, this);
		this.beforeRenderCbs.push(this.update.bind(this));
		q.devScene && this.debug();
		this.isReady();
	}
	cameraOptions() {
		this.camera.basePosition.set(0, 0, 5);
		this.camera.baseTarget.set(0, 0, 0);
		this.camera.displacement.position.set(.1, .05);
		this.camera.shake.setScalar(.02);
		this.camera.shakeSpeed.setScalar(.1);
		this.camera.initialPosition = this.camera.basePosition.clone();
		this.camera.initialTarget = this.camera.baseTarget.clone();
	}
	renderOptions() {
		Promise.resolve().then(() => {
			O3(this, this.composer);
			const e = q.devScene ? this.composer : he.composer;
			e.__hasBloomPass || (e.__hasBloomPass = true, e.addPass(new Fd().addBloom({
				debug: q.devScene,
				levels: 6,
				luminanceThreshold: .2,
				intensity: 1,
				radius: .85
			})));
		});
	}
	async createBg() {
		this.bg = new k3(this);
		await this.bg.ready;
	}
	async createBackgroundShapes() {
		this.backgroundshapes = new rF(this);
		await this.backgroundshapes.ready;
	}
	async createBlurryText() {
		this.blurrytext = new z3(this);
		await this.blurrytext.ready;
	}
	createCube(e = {}, t) {
		const s = this.options.verticalOffset * (this.options.cubes.length + 1), n = q.devScene ? 0 : (1 + t) * this.options.verticalOffset, r = q.devScene ? 0 : n / s, a = new nF(this, {
			index: t,
			scrollPosition: n,
			centeredProgress: r,
			...e
		});
		return this.cubes.push(a), a.ready;
	}
	async createEnvironmentMap() {
		const e = le.load("cubes_env.exr"), t = new kp(he.renderer.webgl);
		await e._loaded;
		this.envmap = t.fromEquirectangular(e).texture;
		t.dispose();
	}
	async playInAnimation() {}
	update() {
		const e = (this.options.cubes.length + 1) * this.options.verticalOffset * this.progress;
		this.camera.basePosition.y = this.camera.initialPosition.y + e;
		this.camera.baseTarget.y = this.camera.initialTarget.y + e;
		this.camera.basePosition.z = this.camera.initialPosition.z + this.cameraZoom.value;
		bp.subVectors(this.camera.position, this.camera.target).normalize();
		this._LEFT.crossVectors(this.camera.up, bp);
		this._UP.crossVectors(bp, this._LEFT);
		this.cubes.forEach((r, a) => r.update(this.progress, this.camera.basePosition.y, a));
		this.bg.update(this.progress);
		this.blurrytext.update(this.progress);
		this.backgroundshapes.update(this.progress);
		this.cubes.forEach((r) => {
			r.mesh.material.side = ei;
			r.mesh.material.needsUpdate = true;
			r.mesh.material.uniforms.tTransmissionSamplerMap.value = this._bgTex;
			r.mesh.material.uniforms.uTransmissionSamplerSize.value.set(4, 4);
			r.mesh3.visible = true;
			r.mesh2.visible = false;
			r.plexus.group.visible = false;
		});
		this.textsGroup.visible = false;
		this.blurrytext.mesh.visible = false;
		this.backgroundshapes.mesh.visible = false;
		const t = he.renderer.webgl.getRenderTarget();
		he.renderer.webgl.setRenderTarget(this._transmissionRT);
		he.renderer.webgl.clear(true, true, true);
		he.renderer.webgl.render(this, this.camera);
		he.renderer.webgl.setRenderTarget(t);
		this.cubes.forEach((r) => {
			r.mesh.material.side = es;
			r.mesh.material.needsUpdate = true;
			r.mesh.material.uniforms.tTransmissionSamplerMap.value = this._transmissionRT.texture;
			r.mesh.material.uniforms.uTransmissionSamplerSize.value.set(this._transmissionRT.width, this._transmissionRT.height);
			r.mesh3.visible = false;
			r.mesh2.visible = true;
			r.plexus.group.visible = true;
		});
		this.textsGroup.visible = true;
		this.blurrytext.mesh.visible = true;
		this.backgroundshapes.mesh.visible = true;
		this.controller && (this.camera.fov = 45 - 5 * Math.abs(this.controller.scroll.velocity), this.camera.updateProjectionMatrix());
		let s = 1 / 0, n = 0;
		if (this.cubes.forEach((r, a) => {
			const o = r.options.centeredProgress - this.progress, l = Math.abs(o);
			l < s && (s = l, n = a);
		}), this.cubes[n].mouseFrost) {
			const r = this.cubes[n].mouseFrost.soundVelocity > this._shardVolume ? .2 : .05;
			this._shardVolume = ie.lerpFPS(this._shardVolume, this.cubes[n].mouseFrost.soundVelocity, r);
		}
		Q.emit("webgl_set_audio_volume", "shard", this._shardVolume * .5);
	}
	autoCenter(e, t) {
		let s = 1 / 0, n = 1 / 0;
		this.cubes.forEach((o, l) => {
			const c = o.options.centeredProgress - this.progress, h = Math.abs(c);
			h < s && (s = h, n = c);
		});
		const r = n * (this.height + 1), a = ie.clamp(Math.abs(r) * 6, 1.6, 2.4);
		e.centerScroll(e.scroll.y + r, a);
	}
	detailAnimationIn(e = 0) {
		re.to(this.cameraZoom, {
			overwrite: true,
			value: -3.5,
			duration: 1.25 + e,
			ease: "power3.in"
		});
		re.to(this.cubes.map((t) => t.additionalRotationAmount), {
			overwrite: true,
			value: 0,
			duration: 1 + e,
			ease: "power1.in"
		});
		re.to(this.camera, {
			touchAmount: 0,
			overwrite: true,
			duration: 1.25 + e
		});
		this.cubes.forEach((t) => t.plexus.click());
	}
	detailAnimationOut() {
		re.to(this.cameraZoom, {
			overwrite: true,
			value: 0,
			duration: 1.45,
			ease: "power3.out",
			onComplete: () => {
				this._shardVolume = 0;
				Q.emit("webgl_set_audio_volume", "shard", this._shardVolume);
			}
		});
		re.to(this.cubes.map((e) => e.additionalRotationAmount), {
			overwrite: true,
			value: 1,
			duration: 1.45,
			ease: "power2.out"
		});
		re.to(this.camera, {
			touchAmount: 1,
			overwrite: true,
			duration: 1.45
		});
		this.cubes.forEach((e) => e.plexus.resetClick());
	}
	resize() {
		this.camera.zoom = Math.min(1, q.screen.aspectRatio * 1.25);
		this.camera.updateProjectionMatrix();
		this._transmissionRT.setSize(he.uniforms.resolution.value.x, he.uniforms.resolution.value.y);
	}
	dispose() {}
}


export { _a, aF };
