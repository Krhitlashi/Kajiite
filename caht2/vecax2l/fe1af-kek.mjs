// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
/**
* The texture will simply repeat to infinity.
*
* @type {number}
* @constant
*/
const RepeatWrapping = 1e3;
/**
* The last pixel of the texture stretches to the edge of the mesh.
*
* @type {number}
* @constant
*/
const ClampToEdgeWrapping = 1001;
/**
* The texture will repeats to infinity, mirroring on each repeat.
*
* @type {number}
* @constant
*/
const MirroredRepeatWrapping = 1002;
/**
* Returns the value of the texture element that is nearest (in Manhattan distance)
* to the specified texture coordinates.
*
* @type {number}
* @constant
*/
const NearestFilter = 1003;
/**
* Returns the weighted average of the four texture elements that are closest to the specified
* texture coordinates, and can include items wrapped or repeated from other parts of a texture,
* depending on the values of `wrapS` and `wrapT`, and on the exact mapping.
*
* @type {number}
* @constant
*/
const LinearFilter = 1006;
/**
* Chooses the two mipmaps that most closely match the size of the pixel being textured and uses
* the `LinearFilter` criterion to produce a texture value from each mipmap. The final texture value
* is a weighted average of those two values.
*
* @type {number}
* @constant
*/
const LinearMipmapLinearFilter = 1008;
/**
* An unsigned byte data type for textures.
*
* @type {number}
* @constant
*/
const UnsignedByteType = 1009;
/**
* A float data type for textures.
*
* @type {number}
* @constant
*/
const FloatType = 1015;
/**
* Reads the red, green, blue and alpha components.
*
* @type {number}
* @constant
*/
const RGBAFormat = 1023;
/**
* Discards the green, blue and alpha components and reads just the red component.
*
* @type {number}
* @constant
*/
const RedFormat = 1028;
/**
* Discrete interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
const InterpolateDiscrete = 2300;
/**
* Linear interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
const InterpolateLinear = 2301;
/**
* Smooth interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
const InterpolateSmooth = 2302;
/**
* Bezier interpolation mode for keyframe tracks.
*
* Uses cubic Bezier curves with explicit 2D control points.
* Requires tangent data to be set on the track.
*
* @type {number}
* @constant
*/
const InterpolateBezier = 2303;
/**
* Zero curvature ending for animations.
*
* @type {number}
* @constant
*/
const ZeroCurvatureEnding = 2400;
/**
* Zero slope ending for animations.
*
* @type {number}
* @constant
*/
const ZeroSlopeEnding = 2401;
/**
* Wrap around ending for animations.
*
* @type {number}
* @constant
*/
const WrapAroundEnding = 2402;
/**
* sRGB color space.
*
* @type {string}
* @constant
*/
const SRGBColorSpace = "srgb";
/**
* sRGB-linear color space.
*
* @type {string}
* @constant
*/
const LinearSRGBColorSpace = "srgb-linear";
/**
* Linear transfer function.
*
* @type {string}
* @constant
*/
const LinearTransfer = "linear";
/**
* sRGB transfer function.
*
* @type {string}
* @constant
*/
const SRGBTransfer = "srgb";
/**
* Keeps the current value.
*
* @type {number}
* @constant
*/
const KeepStencilOp = 7680;
/**
* The contents are intended to be specified once by the application, and used many
* times as the source for drawing and image specification commands.
*
* @type {number}
* @constant
*/
const StaticDrawUsage = 35044;
/**
* WebGL coordinate system.
*
* @type {number}
* @constant
*/
const WebGLCoordinateSystem = 2e3;
/**
* This type represents mouse buttons and interaction types in context of controls.
*
* @typedef {Object} ConstantsMouse
* @property {number} LEFT - The left mouse button.
* @property {number} MIDDLE - The middle mouse button.
* @property {number} RIGHT - The right mouse button.
* @property {number} ROTATE - A rotate interaction.
* @property {number} DOLLY - A dolly interaction.
* @property {number} PAN - A pan interaction.
**/
/**
* This type represents touch interaction types in context of controls.
*
* @typedef {Object} ConstantsTouch
* @property {number} ROTATE - A rotate interaction.
* @property {number} PAN - A pan interaction.
* @property {number} DOLLY_PAN - The dolly-pan interaction.
* @property {number} DOLLY_ROTATE - A dolly-rotate interaction.
**/
/**
* This type represents the different timestamp query types.
*
* @typedef {Object} ConstantsTimestampQuery
* @property {string} COMPUTE - A `compute` timestamp query.
* @property {string} RENDER - A `render` timestamp query.
**/
/**
* Represents the different interpolation sampling types.
*
* @typedef {Object} ConstantsInterpolationSamplingType
* @property {string} PERSPECTIVE - Perspective-correct interpolation.
* @property {string} LINEAR - Linear interpolation.
* @property {string} FLAT - Flat interpolation.
*/
/**
* Represents the different interpolation sampling modes.
*
* @typedef {Object} ConstantsInterpolationSamplingMode
* @property {string} NORMAL - Normal sampling mode.
* @property {string} CENTROID - Centroid sampling mode.
* @property {string} SAMPLE - Sample-specific sampling mode.
* @property {string} FIRST - Flat interpolation using the first vertex.
* @property {string} EITHER - Flat interpolation using either vertex.
*/
/**
* Represents the refresh types of render objects.
*
* @typedef {Object} ConstantsRenderObjectRefreshType
* @property {number} NONE - No refresh required.
* @property {number} SHARED - Only shared uniform buffers require an update.
* @property {number} FULL - The render object requires a full refresh.
*/
/**
* Checks if an array contains values that require Uint32 representation.
*
* This function determines whether the array contains any values >= 65535,
* which would require a Uint32Array rather than a Uint16Array for proper storage.
* The function iterates from the end of the array, assuming larger values are
* typically located at the end.
*
* @private
* @param {Array<number>} array - The array to check.
* @return {boolean} True if the array contains values >= 65535, false otherwise.
*/
function arrayNeedsUint32(array) {
	for (let i = array.length - 1; i >= 0; --i) if (array[i] >= 65535) return true;
	return false;
}
/**
* Map of typed array constructor names to their constructors.
* This mapping enables dynamic creation of typed arrays based on string type names.
*
* @private
* @constant
* @type {Object<string, TypedArrayConstructor>}
*/
const TYPED_ARRAYS = {
	Int8Array,
	Uint8Array,
	Uint8ClampedArray,
	Int16Array,
	Uint16Array,
	Int32Array,
	Uint32Array,
	Float32Array,
	Float64Array
};
if (typeof Float16Array !== "undefined") TYPED_ARRAYS.Float16Array = Float16Array;
/**
* Returns `true` if the given object is a typed array.
*
* @param {any} array - The object to check.
* @return {boolean} Whether the given object is a typed array.
*/
function isTypedArray(array) {
	return ArrayBuffer.isView(array) && !(array instanceof DataView);
}
/**
* Creates an XHTML element with the specified tag name.
*
* This function uses the XHTML namespace to create DOM elements,
* ensuring proper element creation in XML-based contexts.
*
* @private
* @param {string} name - The tag name of the element to create (e.g., 'canvas', 'div').
* @return {HTMLElement} The created XHTML element.
*/
function createElementNS(name) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", name);
}
/**
* Internal cache for tracking warning messages to prevent duplicate warnings.
*
* @private
* @type {Object<string, boolean>}
*/
const _cache = {};
/**
* Enhances log/warn/error messages related to TSL.
*
* @param {Array<any>} params - The original message parameters.
* @returns {Array<any>} The filtered and enhanced message parameters.
*/
function enhanceLogMessage(params) {
	const message = params[0];
	if (typeof message === "string" && message.startsWith("TSL:")) {
		const stackTrace = params[1];
		if (stackTrace && stackTrace.isStackTrace) params[0] += " " + stackTrace.getLocation();
		else params[1] = "Stack trace not available. Enable \"THREE.Node.captureStackTrace\" to capture stack traces.";
	}
	return params;
}
/**
* Logs a warning message with the 'THREE.' prefix.
*
* If a custom console function is set via setConsoleFunction(), it will be used
* instead of the native console.warn. The first parameter is treated as the
* method name and is automatically prefixed with 'THREE.'.
*
* @param {...any} params - The message components. The first param is used as
*                          the method name and prefixed with 'THREE.'.
*/
function warn(...params) {
	params = enhanceLogMessage(params);
	const message = "THREE." + params.shift();
	{
		const stackTrace = params[0];
		if (stackTrace && stackTrace.isStackTrace) console.warn(stackTrace.getError(message));
		else console.warn(message, ...params);
	}
}
/**
* Logs an error message with the 'THREE.' prefix.
*
* If a custom console function is set via setConsoleFunction(), it will be used
* instead of the native console.error. The first parameter is treated as the
* method name and is automatically prefixed with 'THREE.'.
*
* @param {...any} params - The message components. The first param is used as
*                          the method name and prefixed with 'THREE.'.
*/
function error(...params) {
	params = enhanceLogMessage(params);
	const message = "THREE." + params.shift();
	{
		const stackTrace = params[0];
		if (stackTrace && stackTrace.isStackTrace) console.error(stackTrace.getError(message));
		else console.error(message, ...params);
	}
}
/**
* Logs a warning message only once, preventing duplicate warnings.
*
* This function maintains an internal cache of warning messages and will only
* output each unique warning message once. Useful for warnings that may be
* triggered repeatedly but should only be shown to the user once.
*
* @param {...any} params - The warning message components.
*/
function warnOnce(...params) {
	const message = params.join(" ");
	if (message in _cache) return;
	_cache[message] = true;
	warn(...params);
}
/**
* This modules allows to dispatch event objects on custom JavaScript objects.
*
* Main repository: [eventdispatcher.js](https://github.com/mrdoob/eventdispatcher.js/)
*
* Code Example:
* ```js
* class Car extends EventDispatcher {
* 	start() {
*		this.dispatchEvent( { type: 'start', message: 'vroom vroom!' } );
*	}
*};
*
* // Using events with the custom object
* const car = new Car();
* car.addEventListener( 'start', function ( event ) {
* 	alert( event.message );
* } );
*
* car.start();
* ```
*/
var EventDispatcher = class {
	/**
	* Adds the given event listener to the given event type.
	*
	* @param {string} type - The type of event to listen to.
	* @param {Function} listener - The function that gets called when the event is fired.
	*/
	addEventListener(type, listener) {
		if (this._listeners === void 0) this._listeners = {};
		const listeners = this._listeners;
		if (listeners[type] === void 0) listeners[type] = [];
		if (listeners[type].indexOf(listener) === -1) listeners[type].push(listener);
	}
	/**
	* Returns `true` if the given event listener has been added to the given event type.
	*
	* @param {string} type - The type of event.
	* @param {Function} listener - The listener to check.
	* @return {boolean} Whether the given event listener has been added to the given event type.
	*/
	hasEventListener(type, listener) {
		const listeners = this._listeners;
		if (listeners === void 0) return false;
		return listeners[type] !== void 0 && listeners[type].indexOf(listener) !== -1;
	}
	/**
	* Removes the given event listener from the given event type.
	*
	* @param {string} type - The type of event.
	* @param {Function} listener - The listener to remove.
	*/
	removeEventListener(type, listener) {
		const listeners = this._listeners;
		if (listeners === void 0) return;
		const listenerArray = listeners[type];
		if (listenerArray !== void 0) {
			const index = listenerArray.indexOf(listener);
			if (index !== -1) listenerArray.splice(index, 1);
		}
	}
	/**
	* Dispatches an event object.
	*
	* @param {Object} event - The event that gets fired.
	*/
	dispatchEvent(event) {
		const listeners = this._listeners;
		if (listeners === void 0) return;
		const listenerArray = listeners[event.type];
		if (listenerArray !== void 0) {
			event.target = this;
			const array = listenerArray.slice(0);
			for (let i = 0, l = array.length; i < l; i++) array[i].call(this, event);
			event.target = null;
		}
	}
};
const _lut = [
	"00",
	"01",
	"02",
	"03",
	"04",
	"05",
	"06",
	"07",
	"08",
	"09",
	"0a",
	"0b",
	"0c",
	"0d",
	"0e",
	"0f",
	"10",
	"11",
	"12",
	"13",
	"14",
	"15",
	"16",
	"17",
	"18",
	"19",
	"1a",
	"1b",
	"1c",
	"1d",
	"1e",
	"1f",
	"20",
	"21",
	"22",
	"23",
	"24",
	"25",
	"26",
	"27",
	"28",
	"29",
	"2a",
	"2b",
	"2c",
	"2d",
	"2e",
	"2f",
	"30",
	"31",
	"32",
	"33",
	"34",
	"35",
	"36",
	"37",
	"38",
	"39",
	"3a",
	"3b",
	"3c",
	"3d",
	"3e",
	"3f",
	"40",
	"41",
	"42",
	"43",
	"44",
	"45",
	"46",
	"47",
	"48",
	"49",
	"4a",
	"4b",
	"4c",
	"4d",
	"4e",
	"4f",
	"50",
	"51",
	"52",
	"53",
	"54",
	"55",
	"56",
	"57",
	"58",
	"59",
	"5a",
	"5b",
	"5c",
	"5d",
	"5e",
	"5f",
	"60",
	"61",
	"62",
	"63",
	"64",
	"65",
	"66",
	"67",
	"68",
	"69",
	"6a",
	"6b",
	"6c",
	"6d",
	"6e",
	"6f",
	"70",
	"71",
	"72",
	"73",
	"74",
	"75",
	"76",
	"77",
	"78",
	"79",
	"7a",
	"7b",
	"7c",
	"7d",
	"7e",
	"7f",
	"80",
	"81",
	"82",
	"83",
	"84",
	"85",
	"86",
	"87",
	"88",
	"89",
	"8a",
	"8b",
	"8c",
	"8d",
	"8e",
	"8f",
	"90",
	"91",
	"92",
	"93",
	"94",
	"95",
	"96",
	"97",
	"98",
	"99",
	"9a",
	"9b",
	"9c",
	"9d",
	"9e",
	"9f",
	"a0",
	"a1",
	"a2",
	"a3",
	"a4",
	"a5",
	"a6",
	"a7",
	"a8",
	"a9",
	"aa",
	"ab",
	"ac",
	"ad",
	"ae",
	"af",
	"b0",
	"b1",
	"b2",
	"b3",
	"b4",
	"b5",
	"b6",
	"b7",
	"b8",
	"b9",
	"ba",
	"bb",
	"bc",
	"bd",
	"be",
	"bf",
	"c0",
	"c1",
	"c2",
	"c3",
	"c4",
	"c5",
	"c6",
	"c7",
	"c8",
	"c9",
	"ca",
	"cb",
	"cc",
	"cd",
	"ce",
	"cf",
	"d0",
	"d1",
	"d2",
	"d3",
	"d4",
	"d5",
	"d6",
	"d7",
	"d8",
	"d9",
	"da",
	"db",
	"dc",
	"dd",
	"de",
	"df",
	"e0",
	"e1",
	"e2",
	"e3",
	"e4",
	"e5",
	"e6",
	"e7",
	"e8",
	"e9",
	"ea",
	"eb",
	"ec",
	"ed",
	"ee",
	"ef",
	"f0",
	"f1",
	"f2",
	"f3",
	"f4",
	"f5",
	"f6",
	"f7",
	"f8",
	"f9",
	"fa",
	"fb",
	"fc",
	"fd",
	"fe",
	"ff"
];
/**
* Generate a [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier)
* (universally unique identifier).
*
* @return {string} The UUID.
*/
function generateUUID() {
	const d0 = Math.random() * 0xffffffff | 0;
	const d1 = Math.random() * 0xffffffff | 0;
	const d2 = Math.random() * 0xffffffff | 0;
	const d3 = Math.random() * 0xffffffff | 0;
	return (_lut[d0 & 255] + _lut[d0 >> 8 & 255] + _lut[d0 >> 16 & 255] + _lut[d0 >> 24 & 255] + "-" + _lut[d1 & 255] + _lut[d1 >> 8 & 255] + "-" + _lut[d1 >> 16 & 15 | 64] + _lut[d1 >> 24 & 255] + "-" + _lut[d2 & 63 | 128] + _lut[d2 >> 8 & 255] + "-" + _lut[d2 >> 16 & 255] + _lut[d2 >> 24 & 255] + _lut[d3 & 255] + _lut[d3 >> 8 & 255] + _lut[d3 >> 16 & 255] + _lut[d3 >> 24 & 255]).toLowerCase();
}
/**
* Clamps the given value between min and max.
*
* @param {number} value - The value to clamp.
* @param {number} min - The min value.
* @param {number} max - The max value.
* @return {number} The clamped value.
*/
function clamp(value, min, max) {
	return Math.max(min, Math.min(max, value));
}
/**
* Computes the Euclidean modulo of the given parameters that
* is `( ( n % m ) + m ) % m`.
*
* @param {number} n - The first parameter.
* @param {number} m - The second parameter.
* @return {number} The Euclidean modulo.
*/
function euclideanModulo(n, m) {
	return (n % m + m) % m;
}
/**
* Returns a value linearly interpolated from two known points based on the given interval -
* `t = 0` will return `x` and `t = 1` will return `y`.
*
* @param {number} x - The start point
* @param {number} y - The end point.
* @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
* @return {number} The interpolated value.
*/
function lerp(x, y, t) {
	return (1 - t) * x + t * y;
}
/**
* Returns the factor used by {@link normalize} and {@link denormalize} for the given typed array,
* or `undefined` if the values are not scaled (float arrays) or the array type is not supported.
*
* @param {TypedArray} array - The typed array that defines the data type of the value.
* @return {number|undefined} The normalization factor.
*/
function getNormalizationScale(array) {
	switch (array.constructor) {
		case Uint32Array: return 0xffffffff;
		case Uint16Array: return 65535;
		case Uint8Array:
		case Uint8ClampedArray: return 255;
		case Int32Array: return 0x7fffffff;
		case Int16Array: return 32767;
		case Int8Array: return 127;
		default: return;
	}
}
/**
* Denormalizes the given value according to the given typed array.
*
* @param {number} value - The value to denormalize.
* @param {TypedArray} array - The typed array that defines the data type of the value.
* @return {number} The denormalized (float) value in the range `[0,1]` or `[-1,1]`
*/
function denormalize(value, array) {
	if (array.constructor === Float32Array || typeof Float16Array !== "undefined" && array.constructor === Float16Array) return value;
	const scale = getNormalizationScale(array);
	if (scale === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
	return Math.max(value / scale, -1);
}
/**
* Normalizes the given value according to the given typed array.
*
* @param {number} value - The float value in the range `[0,1]` or `[-1,1]` to normalize.
* @param {TypedArray} array - The typed array that defines the data type of the value.
* @return {number} The normalized value.
*/
function normalize(value, array) {
	if (array.constructor === Float32Array || typeof Float16Array !== "undefined" && array.constructor === Float16Array) return value;
	const scale = getNormalizationScale(array);
	if (scale === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
	return Math.round(value * scale);
}
/**
* Class representing a 2D vector. A 2D vector is an ordered pair of numbers
* (labeled x and y), which can be used to represent a number of things, such as:
*
* - A point in 2D space (i.e. a position on a plane).
* - A direction and length across a plane. In three.js the length will
* always be the Euclidean distance(straight-line distance) from `(0, 0)` to `(x, y)`
* and the direction is also measured from `(0, 0)` towards `(x, y)`.
* - Any arbitrary ordered pair of numbers.
*
* There are other things a 2D vector can be used to represent, such as
* momentum vectors, complex numbers and so on, however these are the most
* common uses in three.js.
*
* Iterating through a vector instance will yield its components `(x, y)` in
* the corresponding order.
* ```js
* const a = new THREE.Vector2( 0, 1 );
*
* //no arguments; will be initialised to (0, 0)
* const b = new THREE.Vector2( );
*
* const d = a.distanceTo( b );
* ```
*/
var Vector2 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isVector2 = true;
	}
	/**
	* Constructs a new 2D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	*/
	constructor(x = 0, y = 0) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
	}
	/**
	* Alias for {@link Vector2#x}.
	*
	* @type {number}
	*/
	get width() {
		return this.x;
	}
	set width(value) {
		this.x = value;
	}
	/**
	* Alias for {@link Vector2#y}.
	*
	* @type {number}
	*/
	get height() {
		return this.y;
	}
	set height(value) {
		this.y = value;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @return {Vector2} A reference to this vector.
	*/
	set(x, y) {
		this.x = x;
		this.y = y;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector2} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value
	*
	* @param {number} x - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value
	*
	* @param {number} y - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y.
	* @param {number} value - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			default: throw new Error("THREE.Vector2: index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw new Error("THREE.Vector2: index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector2} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector2} v - The vector to copy.
	* @return {Vector2} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector2} v - The vector to add.
	* @return {Vector2} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector2} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector2} a - The first vector.
	* @param {Vector2} b - The second vector.
	* @return {Vector2} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector2} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector2} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector2} v - The vector to subtract.
	* @return {Vector2} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector2} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector2} a - The first vector.
	* @param {Vector2} b - The second vector.
	* @return {Vector2} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector2} v - The vector to multiply.
	* @return {Vector2} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector2} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		return this;
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector2} v - The vector to divide.
	* @return {Vector2} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector2} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* Multiplies this vector (with an implicit 1 as the 3rd component) by
	* the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to apply.
	* @return {Vector2} A reference to this vector.
	*/
	applyMatrix3(m) {
		const x = this.x, y = this.y;
		const e = m.elements;
		this.x = e[0] * x + e[3] * y + e[6];
		this.y = e[1] * x + e[4] * y + e[7];
		return this;
	}
	/**
	* If this vector's x or y value is greater than the given vector's x or y
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector2} v - The vector.
	* @return {Vector2} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		return this;
	}
	/**
	* If this vector's x or y value is less than the given vector's x or y
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector2} v - The vector.
	* @return {Vector2} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		return this;
	}
	/**
	* If this vector's x or y value is greater than the max vector's x or y
	* value, it is replaced by the corresponding value.
	* If this vector's x or y value is less than the min vector's x or y value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector2} min - The minimum x and y values.
	* @param {Vector2} max - The maximum x and y values in the desired range.
	* @return {Vector2} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp(this.x, min.x, max.x);
		this.y = clamp(this.y, min.y, max.y);
		return this;
	}
	/**
	* If this vector's x or y values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x or y values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector2} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp(this.x, minVal, maxVal);
		this.y = clamp(this.y, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector2} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector2} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x and y = -y.
	*
	* @return {Vector2} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector2} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y;
	}
	/**
	* Calculates the cross product of this vector and the given one (in that order).
	*
	* @param {Vector2} v - The vector to compute the cross product with.
	* @return {number} The result of the cross product.
	*/
	cross(v) {
		return this.x * v.y - this.y * v.x;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector2} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Computes the angle in radians of this vector with respect to the positive x-axis.
	*
	* @return {number} The angle in radians.
	*/
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	/**
	* Returns the angle between the given vector and this instance in radians.
	*
	* @param {Vector2} v - The vector to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(v) {
		const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
		if (denominator === 0) return Math.PI / 2;
		const theta = this.dot(v) / denominator;
		return Math.acos(clamp(theta, -1, 1));
	}
	/**
	* Computes the distance from the given vector to this instance.
	*
	* @param {Vector2} v - The vector to compute the distance to.
	* @return {number} The distance.
	*/
	distanceTo(v) {
		return Math.sqrt(this.distanceToSquared(v));
	}
	/**
	* Computes the squared distance from the given vector to this instance.
	* If you are just comparing the distance with another distance, you should compare
	* the distance squared instead as it is slightly more efficient to calculate.
	*
	* @param {Vector2} v - The vector to compute the squared distance to.
	* @return {number} The squared distance.
	*/
	distanceToSquared(v) {
		const dx = this.x - v.x, dy = this.y - v.y;
		return dx * dx + dy * dy;
	}
	/**
	* Computes the Manhattan distance from the given vector to this instance.
	*
	* @param {Vector2} v - The vector to compute the Manhattan distance to.
	* @return {number} The Manhattan distance.
	*/
	manhattanDistanceTo(v) {
		return Math.abs(this.x - v.x) + Math.abs(this.y - v.y);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector2} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector2} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector2} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector2} v1 - The first vector.
	* @param {Vector2} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector2} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector2} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]` and y
	* value to be `array[ offset + 1 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector2} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector2} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		return this;
	}
	/**
	* Rotates this vector around the given center by the given angle.
	*
	* @param {Vector2} center - The point around which to rotate.
	* @param {number} angle - The angle to rotate, in radians.
	* @return {Vector2} A reference to this vector.
	*/
	rotateAround(center, angle) {
		const c = Math.cos(angle), s = Math.sin(angle);
		const x = this.x - center.x;
		const y = this.y - center.y;
		this.x = x * c - y * s + center.x;
		this.y = x * s + y * c + center.y;
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector2} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
	}
};
/**
* Class for representing a Quaternion. Quaternions are used in three.js to represent rotations.
*
* Iterating through a vector instance will yield its components `(x, y, z, w)` in
* the corresponding order.
*
* Note that three.js expects Quaternions to be normalized.
* ```js
* const quaternion = new THREE.Quaternion();
* quaternion.setFromAxisAngle( new THREE.Vector3( 0, 1, 0 ), Math.PI / 2 );
*
* const vector = new THREE.Vector3( 1, 0, 0 );
* vector.applyQuaternion( quaternion );
* ```
*/
var Quaternion = class {
	/**
	* Constructs a new quaternion.
	*
	* @param {number} [x=0] - The x value of this quaternion.
	* @param {number} [y=0] - The y value of this quaternion.
	* @param {number} [z=0] - The z value of this quaternion.
	* @param {number} [w=1] - The w value of this quaternion.
	*/
	constructor(x = 0, y = 0, z = 0, w = 1) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isQuaternion = true;
		this._x = x;
		this._y = y;
		this._z = z;
		this._w = w;
	}
	/**
	* Interpolates between two quaternions via SLERP. This implementation assumes the
	* quaternion data are managed in flat arrays.
	*
	* @param {Array<number>} dst - The destination array.
	* @param {number} dstOffset - An offset into the destination array.
	* @param {Array<number>} src0 - The source array of the first quaternion.
	* @param {number} srcOffset0 - An offset into the first source array.
	* @param {Array<number>} src1 -  The source array of the second quaternion.
	* @param {number} srcOffset1 - An offset into the second source array.
	* @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
	* @see {@link Quaternion#slerp}
	*/
	static slerpFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1, t) {
		let x0 = src0[srcOffset0 + 0], y0 = src0[srcOffset0 + 1], z0 = src0[srcOffset0 + 2], w0 = src0[srcOffset0 + 3];
		let x1 = src1[srcOffset1 + 0], y1 = src1[srcOffset1 + 1], z1 = src1[srcOffset1 + 2], w1 = src1[srcOffset1 + 3];
		if (w0 !== w1 || x0 !== x1 || y0 !== y1 || z0 !== z1) {
			let dot = x0 * x1 + y0 * y1 + z0 * z1 + w0 * w1;
			if (dot < 0) {
				x1 = -x1;
				y1 = -y1;
				z1 = -z1;
				w1 = -w1;
				dot = -dot;
			}
			let s = 1 - t;
			if (dot < .9995) {
				const theta = Math.acos(dot);
				const sin = Math.sin(theta);
				s = Math.sin(s * theta) / sin;
				t = Math.sin(t * theta) / sin;
				x0 = x0 * s + x1 * t;
				y0 = y0 * s + y1 * t;
				z0 = z0 * s + z1 * t;
				w0 = w0 * s + w1 * t;
			} else {
				x0 = x0 * s + x1 * t;
				y0 = y0 * s + y1 * t;
				z0 = z0 * s + z1 * t;
				w0 = w0 * s + w1 * t;
				const f = 1 / Math.sqrt(x0 * x0 + y0 * y0 + z0 * z0 + w0 * w0);
				x0 *= f;
				y0 *= f;
				z0 *= f;
				w0 *= f;
			}
		}
		dst[dstOffset] = x0;
		dst[dstOffset + 1] = y0;
		dst[dstOffset + 2] = z0;
		dst[dstOffset + 3] = w0;
	}
	/**
	* Multiplies two quaternions. This implementation assumes the quaternion data are managed
	* in flat arrays.
	*
	* @param {Array<number>} dst - The destination array.
	* @param {number} dstOffset - An offset into the destination array.
	* @param {Array<number>} src0 - The source array of the first quaternion.
	* @param {number} srcOffset0 - An offset into the first source array.
	* @param {Array<number>} src1 -  The source array of the second quaternion.
	* @param {number} srcOffset1 - An offset into the second source array.
	* @return {Array<number>} The destination array.
	* @see {@link Quaternion#multiplyQuaternions}.
	*/
	static multiplyQuaternionsFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1) {
		const x0 = src0[srcOffset0];
		const y0 = src0[srcOffset0 + 1];
		const z0 = src0[srcOffset0 + 2];
		const w0 = src0[srcOffset0 + 3];
		const x1 = src1[srcOffset1];
		const y1 = src1[srcOffset1 + 1];
		const z1 = src1[srcOffset1 + 2];
		const w1 = src1[srcOffset1 + 3];
		dst[dstOffset] = x0 * w1 + w0 * x1 + y0 * z1 - z0 * y1;
		dst[dstOffset + 1] = y0 * w1 + w0 * y1 + z0 * x1 - x0 * z1;
		dst[dstOffset + 2] = z0 * w1 + w0 * z1 + x0 * y1 - y0 * x1;
		dst[dstOffset + 3] = w0 * w1 - x0 * x1 - y0 * y1 - z0 * z1;
		return dst;
	}
	/**
	* The x value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get x() {
		return this._x;
	}
	set x(value) {
		this._x = value;
		this._onChangeCallback();
	}
	/**
	* The y value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get y() {
		return this._y;
	}
	set y(value) {
		this._y = value;
		this._onChangeCallback();
	}
	/**
	* The z value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get z() {
		return this._z;
	}
	set z(value) {
		this._z = value;
		this._onChangeCallback();
	}
	/**
	* The w value of this quaternion.
	*
	* @type {number}
	* @default 1
	*/
	get w() {
		return this._w;
	}
	set w(value) {
		this._w = value;
		this._onChangeCallback();
	}
	/**
	* Sets the quaternion components.
	*
	* @param {number} x - The x value of this quaternion.
	* @param {number} y - The y value of this quaternion.
	* @param {number} z - The z value of this quaternion.
	* @param {number} w - The w value of this quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	set(x, y, z, w) {
		this._x = x;
		this._y = y;
		this._z = z;
		this._w = w;
		this._onChangeCallback();
		return this;
	}
	/**
	* Returns a new quaternion with copied values from this instance.
	*
	* @return {Quaternion} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	/**
	* Copies the values of the given quaternion to this instance.
	*
	* @param {Quaternion} quaternion - The quaternion to copy.
	* @return {Quaternion} A reference to this quaternion.
	*/
	copy(quaternion) {
		this._x = quaternion.x;
		this._y = quaternion.y;
		this._z = quaternion.z;
		this._w = quaternion.w;
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the rotation specified by the given
	* Euler angles.
	*
	* @param {Euler} euler - The Euler angles.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromEuler(euler, update = true) {
		const x = euler._x, y = euler._y, z = euler._z, order = euler._order;
		const cos = Math.cos;
		const sin = Math.sin;
		const c1 = cos(x / 2);
		const c2 = cos(y / 2);
		const c3 = cos(z / 2);
		const s1 = sin(x / 2);
		const s2 = sin(y / 2);
		const s3 = sin(z / 2);
		switch (order) {
			case "XYZ":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "YXZ":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			case "ZXY":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "ZYX":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			case "YZX":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "XZY":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			default: warn("Quaternion: .setFromEuler() encountered an unknown order: " + order);
		}
		if (update === true) this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the given axis and angle.
	*
	* @param {Vector3} axis - The normalized axis.
	* @param {number} angle - The angle in radians.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromAxisAngle(axis, angle) {
		const halfAngle = angle / 2, s = Math.sin(halfAngle);
		this._x = axis.x * s;
		this._y = axis.y * s;
		this._z = axis.z * s;
		this._w = Math.cos(halfAngle);
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the given rotation matrix.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromRotationMatrix(m) {
		const te = m.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10], trace = m11 + m22 + m33;
		if (trace > 0) {
			const s = .5 / Math.sqrt(trace + 1);
			this._w = .25 / s;
			this._x = (m32 - m23) * s;
			this._y = (m13 - m31) * s;
			this._z = (m21 - m12) * s;
		} else if (m11 > m22 && m11 > m33) {
			const s = 2 * Math.sqrt(1 + m11 - m22 - m33);
			this._w = (m32 - m23) / s;
			this._x = .25 * s;
			this._y = (m12 + m21) / s;
			this._z = (m13 + m31) / s;
		} else if (m22 > m33) {
			const s = 2 * Math.sqrt(1 + m22 - m11 - m33);
			this._w = (m13 - m31) / s;
			this._x = (m12 + m21) / s;
			this._y = .25 * s;
			this._z = (m23 + m32) / s;
		} else {
			const s = 2 * Math.sqrt(1 + m33 - m11 - m22);
			this._w = (m21 - m12) / s;
			this._x = (m13 + m31) / s;
			this._y = (m23 + m32) / s;
			this._z = .25 * s;
		}
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion to the rotation required to rotate the direction vector
	* `vFrom` to the direction vector `vTo`.
	*
	* @param {Vector3} vFrom - The first (normalized) direction vector.
	* @param {Vector3} vTo - The second (normalized) direction vector.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromUnitVectors(vFrom, vTo) {
		let r = vFrom.dot(vTo) + 1;
		if (r < 1e-8) {
			r = 0;
			if (Math.abs(vFrom.x) > Math.abs(vFrom.z)) {
				this._x = -vFrom.y;
				this._y = vFrom.x;
				this._z = 0;
				this._w = r;
			} else {
				this._x = 0;
				this._y = -vFrom.z;
				this._z = vFrom.y;
				this._w = r;
			}
		} else {
			this._x = vFrom.y * vTo.z - vFrom.z * vTo.y;
			this._y = vFrom.z * vTo.x - vFrom.x * vTo.z;
			this._z = vFrom.x * vTo.y - vFrom.y * vTo.x;
			this._w = r;
		}
		return this.normalize();
	}
	/**
	* Returns the angle between this quaternion and the given one in radians.
	*
	* @param {Quaternion} q - The quaternion to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(q) {
		return 2 * Math.acos(Math.abs(clamp(this.dot(q), -1, 1)));
	}
	/**
	* Rotates this quaternion by a given angular step to the given quaternion.
	* The method ensures that the final quaternion will not overshoot `q`.
	*
	* @param {Quaternion} q - The target quaternion.
	* @param {number} step - The angular step in radians.
	* @return {Quaternion} A reference to this quaternion.
	*/
	rotateTowards(q, step) {
		const angle = this.angleTo(q);
		if (angle === 0) return this;
		const t = Math.min(1, step / angle);
		this.slerp(q, t);
		return this;
	}
	/**
	* Sets this quaternion to the identity quaternion; that is, to the
	* quaternion that represents "no rotation".
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	identity() {
		return this.set(0, 0, 0, 1);
	}
	/**
	* Inverts this quaternion via {@link Quaternion#conjugate}. The
	* quaternion is assumed to have unit length.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	invert() {
		return this.conjugate();
	}
	/**
	* Returns the rotational conjugate of this quaternion. The conjugate of a
	* quaternion represents the same rotation in the opposite direction about
	* the rotational axis.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	conjugate() {
		this._x *= -1;
		this._y *= -1;
		this._z *= -1;
		this._onChangeCallback();
		return this;
	}
	/**
	* Calculates the dot product of this quaternion and the given one.
	*
	* @param {Quaternion} v - The quaternion to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this._x * v._x + this._y * v._y + this._z * v._z + this._w * v._w;
	}
	/**
	* Computes the squared Euclidean length (straight-line length) of this quaternion,
	* considered as a 4 dimensional vector. This can be useful if you are comparing the
	* lengths of two quaternions, as this is a slightly more efficient calculation than
	* {@link Quaternion#length}.
	*
	* @return {number} The squared Euclidean length.
	*/
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	/**
	* Computes the Euclidean length (straight-line length) of this quaternion,
	* considered as a 4 dimensional vector.
	*
	* @return {number} The Euclidean length.
	*/
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	/**
	* Normalizes this quaternion - that is, calculated the quaternion that performs
	* the same rotation as this one, but has a length equal to `1`.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	normalize() {
		let l = this.length();
		if (l === 0) {
			this._x = 0;
			this._y = 0;
			this._z = 0;
			this._w = 1;
		} else {
			l = 1 / l;
			this._x = this._x * l;
			this._y = this._y * l;
			this._z = this._z * l;
			this._w = this._w * l;
		}
		this._onChangeCallback();
		return this;
	}
	/**
	* Multiplies this quaternion by the given one.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	multiply(q) {
		return this.multiplyQuaternions(this, q);
	}
	/**
	* Pre-multiplies this quaternion by the given one.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	premultiply(q) {
		return this.multiplyQuaternions(q, this);
	}
	/**
	* Multiplies the given quaternions and stores the result in this instance.
	*
	* @param {Quaternion} a - The first quaternion.
	* @param {Quaternion} b - The second quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	multiplyQuaternions(a, b) {
		const qax = a._x, qay = a._y, qaz = a._z, qaw = a._w;
		const qbx = b._x, qby = b._y, qbz = b._z, qbw = b._w;
		this._x = qax * qbw + qaw * qbx + qay * qbz - qaz * qby;
		this._y = qay * qbw + qaw * qby + qaz * qbx - qax * qbz;
		this._z = qaz * qbw + qaw * qbz + qax * qby - qay * qbx;
		this._w = qaw * qbw - qax * qbx - qay * qby - qaz * qbz;
		this._onChangeCallback();
		return this;
	}
	/**
	* Performs a spherical linear interpolation between this quaternion and the target quaternion.
	*
	* @param {Quaternion} qb - The target quaternion.
	* @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
	* @return {Quaternion} A reference to this quaternion.
	*/
	slerp(qb, t) {
		let x = qb._x, y = qb._y, z = qb._z, w = qb._w;
		let dot = this.dot(qb);
		if (dot < 0) {
			x = -x;
			y = -y;
			z = -z;
			w = -w;
			dot = -dot;
		}
		let s = 1 - t;
		if (dot < .9995) {
			const theta = Math.acos(dot);
			const sin = Math.sin(theta);
			s = Math.sin(s * theta) / sin;
			t = Math.sin(t * theta) / sin;
			this._x = this._x * s + x * t;
			this._y = this._y * s + y * t;
			this._z = this._z * s + z * t;
			this._w = this._w * s + w * t;
			this._onChangeCallback();
		} else {
			this._x = this._x * s + x * t;
			this._y = this._y * s + y * t;
			this._z = this._z * s + z * t;
			this._w = this._w * s + w * t;
			this.normalize();
		}
		return this;
	}
	/**
	* Performs a spherical linear interpolation between the given quaternions
	* and stores the result in this quaternion.
	*
	* @param {Quaternion} qa - The source quaternion.
	* @param {Quaternion} qb - The target quaternion.
	* @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
	* @return {Quaternion} A reference to this quaternion.
	*/
	slerpQuaternions(qa, qb, t) {
		return this.copy(qa).slerp(qb, t);
	}
	/**
	* Sets this quaternion to a uniformly random, normalized quaternion.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	random() {
		const theta1 = 2 * Math.PI * Math.random();
		const theta2 = 2 * Math.PI * Math.random();
		const x0 = Math.random();
		const r1 = Math.sqrt(1 - x0);
		const r2 = Math.sqrt(x0);
		return this.set(r1 * Math.sin(theta1), r1 * Math.cos(theta1), r2 * Math.sin(theta2), r2 * Math.cos(theta2));
	}
	/**
	* Returns `true` if this quaternion is equal with the given one.
	*
	* @param {Quaternion} quaternion - The quaternion to test for equality.
	* @return {boolean} Whether this quaternion is equal with the given one.
	*/
	equals(quaternion) {
		return quaternion._x === this._x && quaternion._y === this._y && quaternion._z === this._z && quaternion._w === this._w;
	}
	/**
	* Sets this quaternion's components from the given array.
	*
	* @param {Array<number>} array - An array holding the quaternion component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Quaternion} A reference to this quaternion.
	*/
	fromArray(array, offset = 0) {
		this._x = array[offset];
		this._y = array[offset + 1];
		this._z = array[offset + 2];
		this._w = array[offset + 3];
		this._onChangeCallback();
		return this;
	}
	/**
	* Writes the components of this quaternion to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the quaternion components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The quaternion components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this._x;
		array[offset + 1] = this._y;
		array[offset + 2] = this._z;
		array[offset + 3] = this._w;
		return array;
	}
	/**
	* Sets the components of this quaternion from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
	* @param {number} index - The index into the attribute.
	* @return {Quaternion} A reference to this quaternion.
	*/
	fromBufferAttribute(attribute, index) {
		this._x = attribute.getX(index);
		this._y = attribute.getY(index);
		this._z = attribute.getZ(index);
		this._w = attribute.getW(index);
		this._onChangeCallback();
		return this;
	}
	/**
	* This methods defines the serialization result of this class. Returns the
	* numerical elements of this quaternion in an array of format `[x, y, z, w]`.
	*
	* @return {Array<number>} The serialized quaternion.
	*/
	toJSON() {
		return this.toArray();
	}
	_onChange(callback) {
		this._onChangeCallback = callback;
		return this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x;
		yield this._y;
		yield this._z;
		yield this._w;
	}
};
/**
* Class representing a 3D vector. A 3D vector is an ordered triplet of numbers
* (labeled x, y and z), which can be used to represent a number of things, such as:
*
* - A point in 3D space.
* - A direction and length in 3D space. In three.js the length will
* always be the Euclidean distance(straight-line distance) from `(0, 0, 0)` to `(x, y, z)`
* and the direction is also measured from `(0, 0, 0)` towards `(x, y, z)`.
* - Any arbitrary ordered triplet of numbers.
*
* There are other things a 3D vector can be used to represent, such as
* momentum vectors and so on, however these are the most
* common uses in three.js.
*
* Iterating through a vector instance will yield its components `(x, y, z)` in
* the corresponding order.
* ```js
* const a = new THREE.Vector3( 0, 1, 0 );
*
* //no arguments; will be initialised to (0, 0, 0)
* const b = new THREE.Vector3( );
*
* const d = a.distanceTo( b );
* ```
*/
var Vector3 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isVector3 = true;
	}
	/**
	* Constructs a new 3D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	* @param {number} [z=0] - The z value of this vector.
	*/
	constructor(x = 0, y = 0, z = 0) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
		/**
		* The z value of this vector.
		*
		* @type {number}
		*/
		this.z = z;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @param {number} z - The value of the z component.
	* @return {Vector3} A reference to this vector.
	*/
	set(x, y, z) {
		if (z === void 0) z = this.z;
		this.x = x;
		this.y = y;
		this.z = z;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector3} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		this.z = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value.
	*
	* @param {number} x - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value.
	*
	* @param {number} y - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Sets the vector's z component to the given value.
	*
	* @param {number} z - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setZ(z) {
		this.z = z;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
	* @param {number} value - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			case 2:
				this.z = value;
				break;
			default: throw new Error("THREE.Vector3: index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw new Error("THREE.Vector3: index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector3} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector3} v - The vector to copy.
	* @return {Vector3} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		this.z = v.z;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector3} v - The vector to add.
	* @return {Vector3} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		this.z += v.z;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector3} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		this.z += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		this.z = a.z + b.z;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector3|Vector4} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector3} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		this.z += v.z * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector3} v - The vector to subtract.
	* @return {Vector3} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		this.z -= v.z;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector3} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		this.z -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		this.z = a.z - b.z;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector3} v - The vector to multiply.
	* @return {Vector3} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		this.z *= v.z;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector3} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		this.z *= scalar;
		return this;
	}
	/**
	* Multiplies the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	multiplyVectors(a, b) {
		this.x = a.x * b.x;
		this.y = a.y * b.y;
		this.z = a.z * b.z;
		return this;
	}
	/**
	* Applies the given Euler rotation to this vector.
	*
	* @param {Euler} euler - The Euler angles.
	* @return {Vector3} A reference to this vector.
	*/
	applyEuler(euler) {
		return this.applyQuaternion(_quaternion$5.setFromEuler(euler));
	}
	/**
	* Applies a rotation specified by an axis and an angle to this vector.
	*
	* @param {Vector3} axis - A normalized vector representing the rotation axis.
	* @param {number} angle - The angle in radians.
	* @return {Vector3} A reference to this vector.
	*/
	applyAxisAngle(axis, angle) {
		return this.applyQuaternion(_quaternion$5.setFromAxisAngle(axis, angle));
	}
	/**
	* Multiplies this vector with the given 3x3 matrix.
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	applyMatrix3(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		this.x = e[0] * x + e[3] * y + e[6] * z;
		this.y = e[1] * x + e[4] * y + e[7] * z;
		this.z = e[2] * x + e[5] * y + e[8] * z;
		return this;
	}
	/**
	* Multiplies this vector by the given normal matrix and normalizes
	* the result.
	*
	* @param {Matrix3} m - The normal matrix.
	* @return {Vector3} A reference to this vector.
	*/
	applyNormalMatrix(m) {
		return this.applyMatrix3(m).normalize();
	}
	/**
	* Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
	* divides by perspective.
	*
	* @param {Matrix4} m - The matrix to apply.
	* @return {Vector3} A reference to this vector.
	*/
	applyMatrix4(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
		this.x = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w;
		this.y = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w;
		this.z = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
		return this;
	}
	/**
	* Applies the given Quaternion to this vector.
	*
	* @param {Quaternion} q - The Quaternion (assumed to be normalized).
	* @return {Vector3} A reference to this vector.
	*/
	applyQuaternion(q) {
		const vx = this.x, vy = this.y, vz = this.z;
		const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
		const tx = 2 * (qy * vz - qz * vy);
		const ty = 2 * (qz * vx - qx * vz);
		const tz = 2 * (qx * vy - qy * vx);
		this.x = vx + qw * tx + qy * tz - qz * ty;
		this.y = vy + qw * ty + qz * tx - qx * tz;
		this.z = vz + qw * tz + qx * ty - qy * tx;
		return this;
	}
	/**
	* Projects this vector from world space into the camera's normalized
	* device coordinate (NDC) space.
	*
	* @param {Camera} camera - The camera.
	* @return {Vector3} A reference to this vector.
	*/
	project(camera) {
		return this.applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
	}
	/**
	* Unprojects this vector from the camera's normalized device coordinate (NDC)
	* space into world space.
	*
	* @param {Camera} camera - The camera.
	* @return {Vector3} A reference to this vector.
	*/
	unproject(camera) {
		return this.applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld);
	}
	/**
	* Transforms this vector by the upper left 3x3 sub-matrix of the given 4x4 matrix,
	* and normalizes the result.
	*
	* @param {Matrix4} m - The matrix.
	* @return {Vector3} A reference to this vector.
	*/
	transformDirection(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		this.x = e[0] * x + e[4] * y + e[8] * z;
		this.y = e[1] * x + e[5] * y + e[9] * z;
		this.z = e[2] * x + e[6] * y + e[10] * z;
		return this.normalize();
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector3} v - The vector to divide.
	* @return {Vector3} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		this.z /= v.z;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector3} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* If this vector's x, y or z value is greater than the given vector's x, y or z
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector3} v - The vector.
	* @return {Vector3} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		this.z = Math.min(this.z, v.z);
		return this;
	}
	/**
	* If this vector's x, y or z value is less than the given vector's x, y or z
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector3} v - The vector.
	* @return {Vector3} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		this.z = Math.max(this.z, v.z);
		return this;
	}
	/**
	* If this vector's x, y or z value is greater than the max vector's x, y or z
	* value, it is replaced by the corresponding value.
	* If this vector's x, y or z value is less than the min vector's x, y or z value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector3} min - The minimum x, y and z values.
	* @param {Vector3} max - The maximum x, y and z values in the desired range.
	* @return {Vector3} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp(this.x, min.x, max.x);
		this.y = clamp(this.y, min.y, max.y);
		this.z = clamp(this.z, min.z, max.z);
		return this;
	}
	/**
	* If this vector's x, y or z values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x, y or z values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector3} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp(this.x, minVal, maxVal);
		this.y = clamp(this.y, minVal, maxVal);
		this.z = clamp(this.z, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector3} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		this.z = Math.floor(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		this.z = Math.ceil(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector3} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		this.z = Math.round(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		this.z = Math.trunc(this.z);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
	*
	* @return {Vector3} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		this.z = -this.z;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector3} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y + this.z * v.z;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector3} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector3} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector3} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector3} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		this.z += (v.z - this.z) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector3} v1 - The first vector.
	* @param {Vector3} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector3} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		this.z = v1.z + (v2.z - v1.z) * alpha;
		return this;
	}
	/**
	* Calculates the cross product of this vector and the given one (in that order)
	* and stores the result in this instance.
	*
	* @param {Vector3} v - The vector to compute the cross product with.
	* @return {Vector3} A reference to this vector.
	*/
	cross(v) {
		return this.crossVectors(this, v);
	}
	/**
	* Calculates the cross product of the given vectors and stores the result
	* in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	crossVectors(a, b) {
		const ax = a.x, ay = a.y, az = a.z;
		const bx = b.x, by = b.y, bz = b.z;
		this.x = ay * bz - az * by;
		this.y = az * bx - ax * bz;
		this.z = ax * by - ay * bx;
		return this;
	}
	/**
	* Projects this vector onto the given one.
	*
	* @param {Vector3} v - The vector to project to.
	* @return {Vector3} A reference to this vector.
	*/
	projectOnVector(v) {
		const denominator = v.lengthSq();
		if (denominator === 0) return this.set(0, 0, 0);
		const scalar = v.dot(this) / denominator;
		return this.copy(v).multiplyScalar(scalar);
	}
	/**
	* Projects this vector onto a plane by subtracting this
	* vector projected onto the plane's normal from this vector.
	*
	* @param {Vector3} planeNormal - The plane normal.
	* @return {Vector3} A reference to this vector.
	*/
	projectOnPlane(planeNormal) {
		_vector$c.copy(this).projectOnVector(planeNormal);
		return this.sub(_vector$c);
	}
	/**
	* Reflects this vector off a plane orthogonal to the given normal vector.
	*
	* @param {Vector3} normal - The (normalized) normal vector.
	* @return {Vector3} A reference to this vector.
	*/
	reflect(normal) {
		return this.sub(_vector$c.copy(normal).multiplyScalar(2 * this.dot(normal)));
	}
	/**
	* Returns the angle between the given vector and this instance in radians.
	*
	* @param {Vector3} v - The vector to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(v) {
		const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
		if (denominator === 0) return Math.PI / 2;
		const theta = this.dot(v) / denominator;
		return Math.acos(clamp(theta, -1, 1));
	}
	/**
	* Computes the distance from the given vector to this instance.
	*
	* @param {Vector3} v - The vector to compute the distance to.
	* @return {number} The distance.
	*/
	distanceTo(v) {
		return Math.sqrt(this.distanceToSquared(v));
	}
	/**
	* Computes the squared distance from the given vector to this instance.
	* If you are just comparing the distance with another distance, you should compare
	* the distance squared instead as it is slightly more efficient to calculate.
	*
	* @param {Vector3} v - The vector to compute the squared distance to.
	* @return {number} The squared distance.
	*/
	distanceToSquared(v) {
		const dx = this.x - v.x, dy = this.y - v.y, dz = this.z - v.z;
		return dx * dx + dy * dy + dz * dz;
	}
	/**
	* Computes the Manhattan distance from the given vector to this instance.
	*
	* @param {Vector3} v - The vector to compute the Manhattan distance to.
	* @return {number} The Manhattan distance.
	*/
	manhattanDistanceTo(v) {
		return Math.abs(this.x - v.x) + Math.abs(this.y - v.y) + Math.abs(this.z - v.z);
	}
	/**
	* Sets the vector components from the given spherical coordinates.
	*
	* @param {Spherical} s - The spherical coordinates.
	* @return {Vector3} A reference to this vector.
	*/
	setFromSpherical(s) {
		return this.setFromSphericalCoords(s.radius, s.phi, s.theta);
	}
	/**
	* Sets the vector components from the given spherical coordinates.
	*
	* @param {number} radius - The radius.
	* @param {number} phi - The phi angle in radians.
	* @param {number} theta - The theta angle in radians.
	* @return {Vector3} A reference to this vector.
	*/
	setFromSphericalCoords(radius, phi, theta) {
		const sinPhiRadius = Math.sin(phi) * radius;
		this.x = sinPhiRadius * Math.sin(theta);
		this.y = Math.cos(phi) * radius;
		this.z = sinPhiRadius * Math.cos(theta);
		return this;
	}
	/**
	* Sets the vector components from the given cylindrical coordinates.
	*
	* @param {Cylindrical} c - The cylindrical coordinates.
	* @return {Vector3} A reference to this vector.
	*/
	setFromCylindrical(c) {
		return this.setFromCylindricalCoords(c.radius, c.theta, c.y);
	}
	/**
	* Sets the vector components from the given cylindrical coordinates.
	*
	* @param {number} radius - The radius.
	* @param {number} theta - The theta angle in radians.
	* @param {number} y - The y value.
	* @return {Vector3} A reference to this vector.
	*/
	setFromCylindricalCoords(radius, theta, y) {
		this.x = radius * Math.sin(theta);
		this.y = y;
		this.z = radius * Math.cos(theta);
		return this;
	}
	/**
	* Sets the vector components to the position elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixPosition(m) {
		const e = m.elements;
		this.x = e[12];
		this.y = e[13];
		this.z = e[14];
		return this;
	}
	/**
	* Sets the vector components to the scale elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixScale(m) {
		const sx = this.setFromMatrixColumn(m, 0).length();
		const sy = this.setFromMatrixColumn(m, 1).length();
		const sz = this.setFromMatrixColumn(m, 2).length();
		this.x = sx;
		this.y = sy;
		this.z = sz;
		return this;
	}
	/**
	* Sets the vector components from the specified matrix column.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @param {number} index - The column index.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixColumn(m, index) {
		return this.fromArray(m.elements, index * 4);
	}
	/**
	* Sets the vector components from the specified matrix column.
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @param {number} index - The column index.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrix3Column(m, index) {
		return this.fromArray(m.elements, index * 3);
	}
	/**
	* Sets the vector components from the given Euler angles.
	*
	* @param {Euler} e - The Euler angles to set.
	* @return {Vector3} A reference to this vector.
	*/
	setFromEuler(e) {
		this.x = e._x;
		this.y = e._y;
		this.z = e._z;
		return this;
	}
	/**
	* Sets the vector components from the RGB components of the
	* given color.
	*
	* @param {Color} c - The color to set.
	* @return {Vector3} A reference to this vector.
	*/
	setFromColor(c) {
		this.x = c.r;
		this.y = c.g;
		this.z = c.b;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector3} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y && v.z === this.z;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
	* and z value to be `array[ offset + 2 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector3} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		this.z = array[offset + 2];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		array[offset + 2] = this.z;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector3} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		this.z = attribute.getZ(index);
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector3} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		this.z = Math.random();
		return this;
	}
	/**
	* Sets this vector to a uniformly random point on a unit sphere.
	*
	* @return {Vector3} A reference to this vector.
	*/
	randomDirection() {
		const theta = Math.random() * Math.PI * 2;
		const u = Math.random() * 2 - 1;
		const c = Math.sqrt(1 - u * u);
		this.x = c * Math.cos(theta);
		this.y = u;
		this.z = c * Math.sin(theta);
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
		yield this.z;
	}
};
const _vector$c = /*@__PURE__*/ new Vector3();
const _quaternion$5 = /*@__PURE__*/ new Quaternion();
/**
* Represents a 3x3 matrix.
*
* A Note on Row-Major and Column-Major Ordering:
*
* The constructor and {@link Matrix3#set} method take arguments in
* [row-major](https://en.wikipedia.org/wiki/Row-_and_column-major_order#Column-major_order)
* order, while internally they are stored in the {@link Matrix3#elements} array in column-major order.
* This means that calling:
* ```js
* const m = new THREE.Matrix3();
* m.set( 11, 12, 13,
*        21, 22, 23,
*        31, 32, 33 );
* ```
* will result in the elements array containing:
* ```js
* m.elements = [ 11, 21, 31,
*                12, 22, 32,
*                13, 23, 33 ];
* ```
* and internally all calculations are performed using column-major ordering.
* However, as the actual ordering makes no difference mathematically and
* most people are used to thinking about matrices in row-major order, the
* three.js documentation shows matrices in row-major order. Just bear in
* mind that if you are reading the source code, you'll have to take the
* transpose of any matrices outlined here to make sense of the calculations.
*/
var Matrix3 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isMatrix3 = true;
	}
	/**
	* Constructs a new 3x3 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	*/
	constructor(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n13, n21, n22, n23, n31, n32, n33);
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @return {Matrix3} A reference to this matrix.
	*/
	set(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
		const te = this.elements;
		te[0] = n11;
		te[1] = n21;
		te[2] = n31;
		te[3] = n12;
		te[4] = n22;
		te[5] = n32;
		te[6] = n13;
		te[7] = n23;
		te[8] = n33;
		return this;
	}
	/**
	* Sets this matrix to the 3x3 identity matrix.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 0, 1, 0, 0, 0, 1);
		return this;
	}
	/**
	* Copies the values of the given matrix to this instance.
	*
	* @param {Matrix3} m - The matrix to copy.
	* @return {Matrix3} A reference to this matrix.
	*/
	copy(m) {
		const te = this.elements;
		const me = m.elements;
		te[0] = me[0];
		te[1] = me[1];
		te[2] = me[2];
		te[3] = me[3];
		te[4] = me[4];
		te[5] = me[5];
		te[6] = me[6];
		te[7] = me[7];
		te[8] = me[8];
		return this;
	}
	/**
	* Extracts the basis of this matrix into the three axis vectors provided.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	extractBasis(xAxis, yAxis, zAxis) {
		xAxis.setFromMatrix3Column(this, 0);
		yAxis.setFromMatrix3Column(this, 1);
		zAxis.setFromMatrix3Column(this, 2);
		return this;
	}
	/**
	* Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	setFromMatrix4(m) {
		const me = m.elements;
		this.set(me[0], me[4], me[8], me[1], me[5], me[9], me[2], me[6], me[10]);
		return this;
	}
	/**
	* Post-multiplies this matrix by the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to multiply with.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiply(m) {
		return this.multiplyMatrices(this, m);
	}
	/**
	* Pre-multiplies this matrix by the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to multiply with.
	* @return {Matrix3} A reference to this matrix.
	*/
	premultiply(m) {
		return this.multiplyMatrices(m, this);
	}
	/**
	* Multiples the given 3x3 matrices and stores the result
	* in this matrix.
	*
	* @param {Matrix3} a - The first matrix.
	* @param {Matrix3} b - The second matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiplyMatrices(a, b) {
		const ae = a.elements;
		const be = b.elements;
		const te = this.elements;
		const a11 = ae[0], a12 = ae[3], a13 = ae[6];
		const a21 = ae[1], a22 = ae[4], a23 = ae[7];
		const a31 = ae[2], a32 = ae[5], a33 = ae[8];
		const b11 = be[0], b12 = be[3], b13 = be[6];
		const b21 = be[1], b22 = be[4], b23 = be[7];
		const b31 = be[2], b32 = be[5], b33 = be[8];
		te[0] = a11 * b11 + a12 * b21 + a13 * b31;
		te[3] = a11 * b12 + a12 * b22 + a13 * b32;
		te[6] = a11 * b13 + a12 * b23 + a13 * b33;
		te[1] = a21 * b11 + a22 * b21 + a23 * b31;
		te[4] = a21 * b12 + a22 * b22 + a23 * b32;
		te[7] = a21 * b13 + a22 * b23 + a23 * b33;
		te[2] = a31 * b11 + a32 * b21 + a33 * b31;
		te[5] = a31 * b12 + a32 * b22 + a33 * b32;
		te[8] = a31 * b13 + a32 * b23 + a33 * b33;
		return this;
	}
	/**
	* Multiplies every component of the matrix by the given scalar.
	*
	* @param {number} s - The scalar.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiplyScalar(s) {
		const te = this.elements;
		te[0] *= s;
		te[3] *= s;
		te[6] *= s;
		te[1] *= s;
		te[4] *= s;
		te[7] *= s;
		te[2] *= s;
		te[5] *= s;
		te[8] *= s;
		return this;
	}
	/**
	* Computes and returns the determinant of this matrix.
	*
	* @return {number} The determinant.
	*/
	determinant() {
		const te = this.elements;
		const a = te[0], b = te[1], c = te[2], d = te[3], e = te[4], f = te[5], g = te[6], h = te[7], i = te[8];
		return a * e * i - a * f * h - b * d * i + b * f * g + c * d * h - c * e * g;
	}
	/**
	* Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
	* You can not invert with a determinant of zero. If you attempt this, the method produces
	* a zero matrix instead.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	invert() {
		const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n12 = te[3], n22 = te[4], n32 = te[5], n13 = te[6], n23 = te[7], n33 = te[8], t11 = n33 * n22 - n32 * n23, t12 = n32 * n13 - n33 * n12, t13 = n23 * n12 - n22 * n13, det = n11 * t11 + n21 * t12 + n31 * t13;
		if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		const detInv = 1 / det;
		te[0] = t11 * detInv;
		te[1] = (n31 * n23 - n33 * n21) * detInv;
		te[2] = (n32 * n21 - n31 * n22) * detInv;
		te[3] = t12 * detInv;
		te[4] = (n33 * n11 - n31 * n13) * detInv;
		te[5] = (n31 * n12 - n32 * n11) * detInv;
		te[6] = t13 * detInv;
		te[7] = (n21 * n13 - n23 * n11) * detInv;
		te[8] = (n22 * n11 - n21 * n12) * detInv;
		return this;
	}
	/**
	* Transposes this matrix in place.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	transpose() {
		let tmp;
		const m = this.elements;
		tmp = m[1];
		m[1] = m[3];
		m[3] = tmp;
		tmp = m[2];
		m[2] = m[6];
		m[6] = tmp;
		tmp = m[5];
		m[5] = m[7];
		m[7] = tmp;
		return this;
	}
	/**
	* Computes the normal matrix which is the inverse transpose of the upper
	* left 3x3 portion of the given 4x4 matrix.
	*
	* @param {Matrix4} matrix4 - The 4x4 matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	getNormalMatrix(matrix4) {
		return this.setFromMatrix4(matrix4).invert().transpose();
	}
	/**
	* Transposes this matrix into the supplied array, and returns itself unchanged.
	*
	* @param {Array<number>} r - An array to store the transposed matrix elements.
	* @return {Matrix3} A reference to this matrix.
	*/
	transposeIntoArray(r) {
		const m = this.elements;
		r[0] = m[0];
		r[1] = m[3];
		r[2] = m[6];
		r[3] = m[1];
		r[4] = m[4];
		r[5] = m[7];
		r[6] = m[2];
		r[7] = m[5];
		r[8] = m[8];
		return this;
	}
	/**
	* Sets the UV transform matrix from offset, repeat, rotation, and center.
	*
	* @param {number} tx - Offset x.
	* @param {number} ty - Offset y.
	* @param {number} sx - Repeat x.
	* @param {number} sy - Repeat y.
	* @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
	* @param {number} cx - Center x of rotation.
	* @param {number} cy - Center y of rotation
	* @return {Matrix3} A reference to this matrix.
	*/
	setUvTransform(tx, ty, sx, sy, rotation, cx, cy) {
		const c = Math.cos(rotation);
		const s = Math.sin(rotation);
		this.set(sx * c, sx * s, -sx * (c * cx + s * cy) + cx + tx, -sy * s, sy * c, -sy * (-s * cx + c * cy) + cy + ty, 0, 0, 1);
		return this;
	}
	/**
	* Scales this matrix with the given scalar values.
	*
	* @deprecated
	* @param {number} sx - The amount to scale in the X axis.
	* @param {number} sy - The amount to scale in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	scale(sx, sy) {
		warnOnce("Matrix3: .scale() is deprecated. Use .makeScale() instead.");
		this.premultiply(_m3.makeScale(sx, sy));
		return this;
	}
	/**
	* Rotates this matrix by the given angle.
	*
	* @deprecated
	* @param {number} theta - The rotation in radians.
	* @return {Matrix3} A reference to this matrix.
	*/
	rotate(theta) {
		warnOnce("Matrix3: .rotate() is deprecated. Use .makeRotation() instead.");
		this.premultiply(_m3.makeRotation(-theta));
		return this;
	}
	/**
	* Translates this matrix by the given scalar values.
	*
	* @deprecated
	* @param {number} tx - The amount to translate in the X axis.
	* @param {number} ty - The amount to translate in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	translate(tx, ty) {
		warnOnce("Matrix3: .translate() is deprecated. Use .makeTranslation() instead.");
		this.premultiply(_m3.makeTranslation(tx, ty));
		return this;
	}
	/**
	* Sets this matrix as a 2D translation transform.
	*
	* @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
	* @param {number} y - The amount to translate in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeTranslation(x, y) {
		if (x.isVector2) this.set(1, 0, x.x, 0, 1, x.y, 0, 0, 1);
		else this.set(1, 0, x, 0, 1, y, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a 2D rotational transformation.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeRotation(theta) {
		const c = Math.cos(theta);
		const s = Math.sin(theta);
		this.set(c, -s, 0, s, c, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a 2D scale transform.
	*
	* @param {number} x - The amount to scale in the X axis.
	* @param {number} y - The amount to scale in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeScale(x, y) {
		this.set(x, 0, 0, 0, y, 0, 0, 0, 1);
		return this;
	}
	/**
	* Returns `true` if this matrix is equal with the given one.
	*
	* @param {Matrix3} matrix - The matrix to test for equality.
	* @return {boolean} Whether this matrix is equal with the given one.
	*/
	equals(matrix) {
		const te = this.elements;
		const me = matrix.elements;
		for (let i = 0; i < 9; i++) if (te[i] !== me[i]) return false;
		return true;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix3} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 9; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Writes the elements of this matrix to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The matrix elements in column-major order.
	*/
	toArray(array = [], offset = 0) {
		const te = this.elements;
		array[offset] = te[0];
		array[offset + 1] = te[1];
		array[offset + 2] = te[2];
		array[offset + 3] = te[3];
		array[offset + 4] = te[4];
		array[offset + 5] = te[5];
		array[offset + 6] = te[6];
		array[offset + 7] = te[7];
		array[offset + 8] = te[8];
		return array;
	}
	/**
	* Returns a matrix with copied values from this instance.
	*
	* @return {Matrix3} A clone of this instance.
	*/
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
};
const _m3 = /*@__PURE__*/ new Matrix3();
const LINEAR_REC709_TO_XYZ = /*@__PURE__*/ new Matrix3().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322);
const XYZ_TO_LINEAR_REC709 = /*@__PURE__*/ new Matrix3().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function createColorManagement() {
	const ColorManagement = {
		enabled: true,
		workingColorSpace: LinearSRGBColorSpace,
		/**
		* Implementations of supported color spaces.
		*
		* Required:
		*	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
		*	- whitePoint: reference white [ x y ]
		*	- transfer: transfer function (pre-defined)
		*	- toXYZ: Matrix3 RGB to XYZ transform
		*	- fromXYZ: Matrix3 XYZ to RGB transform
		*	- luminanceCoefficients: RGB luminance coefficients
		*
		* Optional:
		*  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace, toneMappingMode: 'extended' | 'standard' }
		*  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
		*
		* Reference:
		* - https://www.russellcottrell.com/photo/matrixCalculator.htm
		*/
		spaces: {},
		convert: function(color, sourceColorSpace, targetColorSpace) {
			if (this.enabled === false || sourceColorSpace === targetColorSpace || !sourceColorSpace || !targetColorSpace) return color;
			if (this.spaces[sourceColorSpace].transfer === "srgb") {
				color.r = SRGBToLinear(color.r);
				color.g = SRGBToLinear(color.g);
				color.b = SRGBToLinear(color.b);
			}
			if (this.spaces[sourceColorSpace].primaries !== this.spaces[targetColorSpace].primaries) {
				color.applyMatrix3(this.spaces[sourceColorSpace].toXYZ);
				color.applyMatrix3(this.spaces[targetColorSpace].fromXYZ);
			}
			if (this.spaces[targetColorSpace].transfer === "srgb") {
				color.r = LinearToSRGB(color.r);
				color.g = LinearToSRGB(color.g);
				color.b = LinearToSRGB(color.b);
			}
			return color;
		},
		workingToColorSpace: function(color, targetColorSpace) {
			return this.convert(color, this.workingColorSpace, targetColorSpace);
		},
		colorSpaceToWorking: function(color, sourceColorSpace) {
			return this.convert(color, sourceColorSpace, this.workingColorSpace);
		},
		getPrimaries: function(colorSpace) {
			return this.spaces[colorSpace].primaries;
		},
		getTransfer: function(colorSpace) {
			if (colorSpace === "") return LinearTransfer;
			return this.spaces[colorSpace].transfer;
		},
		getToneMappingMode: function(colorSpace) {
			return this.spaces[colorSpace].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(target, colorSpace = this.workingColorSpace) {
			return target.fromArray(this.spaces[colorSpace].luminanceCoefficients);
		},
		define: function(colorSpaces) {
			Object.assign(this.spaces, colorSpaces);
		},
		_getMatrix: function(targetMatrix, sourceColorSpace, targetColorSpace) {
			return targetMatrix.copy(this.spaces[targetColorSpace].fromXYZ).multiply(this.spaces[sourceColorSpace].toXYZ);
		},
		_getDrawingBufferColorSpace: function(colorSpace) {
			return this.spaces[colorSpace].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(colorSpace = this.workingColorSpace) {
			return this.spaces[colorSpace].workingColorSpaceConfig.unpackColorSpace;
		}
	};
	/******************************************************************************
	* sRGB definitions
	*/
	const REC709_PRIMARIES = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	];
	const REC709_LUMINANCE_COEFFICIENTS = [
		.2126,
		.7152,
		.0722
	];
	const D65 = [.3127, .329];
	ColorManagement.define({
		[LinearSRGBColorSpace]: {
			primaries: REC709_PRIMARIES,
			whitePoint: D65,
			transfer: LinearTransfer,
			toXYZ: LINEAR_REC709_TO_XYZ,
			fromXYZ: XYZ_TO_LINEAR_REC709,
			luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
			workingColorSpaceConfig: { unpackColorSpace: SRGBColorSpace },
			outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
		},
		[SRGBColorSpace]: {
			primaries: REC709_PRIMARIES,
			whitePoint: D65,
			transfer: SRGBTransfer,
			toXYZ: LINEAR_REC709_TO_XYZ,
			fromXYZ: XYZ_TO_LINEAR_REC709,
			luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
			outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
		}
	});
	return ColorManagement;
}
const ColorManagement = /*@__PURE__*/ createColorManagement();
function SRGBToLinear(c) {
	return c < .04045 ? c * .0773993808 : Math.pow(c * .9478672986 + .0521327014, 2.4);
}
function LinearToSRGB(c) {
	return c < .0031308 ? c * 12.92 : 1.055 * Math.pow(c, .41666) - .055;
}
let _canvas;
/**
* A class containing utility functions for images.
*
* @hideconstructor
*/
var ImageUtils = class {
	/**
	* Returns a data URI containing a representation of the given image.
	*
	* @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
	* @param {string} [type='image/png'] - Indicates the image format.
	* @return {string} The data URI.
	*/
	static getDataURL(image, type = "image/png") {
		if (/^data:/i.test(image.src)) return image.src;
		if (typeof HTMLCanvasElement === "undefined") return image.src;
		let canvas;
		if (image instanceof HTMLCanvasElement) canvas = image;
		else {
			if (_canvas === void 0) _canvas = createElementNS("canvas");
			_canvas.width = image.width;
			_canvas.height = image.height;
			const context = _canvas.getContext("2d");
			if (image instanceof ImageData) context.putImageData(image, 0, 0);
			else context.drawImage(image, 0, 0, image.width, image.height);
			canvas = _canvas;
		}
		return canvas.toDataURL(type);
	}
	/**
	* Converts the given sRGB image data to linear color space.
	*
	* @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
	* @return {HTMLCanvasElement|Object} The converted image.
	*/
	static sRGBToLinear(image) {
		if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) {
			const canvas = createElementNS("canvas");
			canvas.width = image.width;
			canvas.height = image.height;
			const context = canvas.getContext("2d");
			context.drawImage(image, 0, 0, image.width, image.height);
			const imageData = context.getImageData(0, 0, image.width, image.height);
			const data = imageData.data;
			for (let i = 0; i < data.length; i++) data[i] = SRGBToLinear(data[i] / 255) * 255;
			context.putImageData(imageData, 0, 0);
			return canvas;
		} else if (image.data) {
			const data = image.data.slice(0);
			for (let i = 0; i < data.length; i++) if (data instanceof Uint8Array || data instanceof Uint8ClampedArray) data[i] = Math.floor(SRGBToLinear(data[i] / 255) * 255);
			else data[i] = SRGBToLinear(data[i]);
			return {
				data,
				width: image.width,
				height: image.height
			};
		} else {
			warn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.");
			return image;
		}
	}
};
let _sourceId = 0;
/**
* Represents the data source of a texture.
*
* The main purpose of this class is to decouple the data definition from the texture
* definition so the same data can be used with multiple texture instances.
*/
var TextureSource = class {
	/**
	* Constructs a new texture source.
	*
	* @param {any} [data=null] - The data definition of a texture.
	*/
	constructor(data = null) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isTextureSource = true;
		/**
		* The ID of the source.
		*
		* @name TextureSource#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _sourceId++ });
		/**
		* The UUID of the source.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The data definition of a texture.
		*
		* @type {any}
		*/
		this.data = data;
		/**
		* This property is only relevant when {@link TextureSource#needsUpdate} is set to `true` and
		* provides more control on how texture data should be processed. When `dataReady` is set
		* to `false`, the engine performs the memory allocation (if necessary) but does not transfer
		* the data into the GPU memory.
		*
		* @type {boolean}
		* @default true
		*/
		this.dataReady = true;
		/**
		* This starts at `0` and counts how many times {@link TextureSource#needsUpdate} is set to `true`.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.version = 0;
	}
	/**
	* Returns the dimensions of the source into the given target vector.
	*
	* @param {(Vector2|Vector3)} target - The target object the result is written into.
	* @return {(Vector2|Vector3)} The dimensions of the source.
	*/
	getSize(target) {
		const data = this.data;
		if (typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement) target.set(data.videoWidth, data.videoHeight, 0);
		else if (typeof VideoFrame !== "undefined" && data instanceof VideoFrame) target.set(data.displayWidth, data.displayHeight, 0);
		else if (data !== null) target.set(data.width || 0, data.height || 0, data.depth || 0);
		else target.set(0, 0, 0);
		return target;
	}
	/**
	* When the property is set to `true`, the engine allocates the memory
	* for the texture (if necessary) and triggers the actual texture upload
	* to the GPU next time the source is used.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsUpdate(value) {
		if (value === true) this.version++;
	}
	/**
	* Serializes the source into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized source.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		if (!isRootObject && meta.images[this.uuid] !== void 0) return meta.images[this.uuid];
		const output = {
			uuid: this.uuid,
			url: ""
		};
		const data = this.data;
		if (data !== null) {
			let url;
			if (Array.isArray(data)) {
				url = [];
				for (let i = 0, l = data.length; i < l; i++) if (data[i].isDataTexture) url.push(serializeImage(data[i].image));
				else url.push(serializeImage(data[i]));
			} else url = serializeImage(data);
			output.url = url;
		}
		if (!isRootObject) meta.images[this.uuid] = output;
		return output;
	}
};
function serializeImage(image) {
	if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) return ImageUtils.getDataURL(image);
	else if (image.data) return {
		data: Array.from(image.data),
		width: image.width,
		height: image.height,
		type: image.data.constructor.name
	};
	else {
		warn("Texture: Unable to serialize Texture.");
		return {};
	}
}
let _textureId = 0;
const _tempVec3 = /*@__PURE__*/ new Vector3();
/**
* Base class for all textures.
*
* Note: After the initial use of a texture, its dimensions, format, and type
* cannot be changed. Instead, call {@link Texture#dispose} on the texture and instantiate a new one.
* Changing sampling or upload parameters like wrap modes, filters, anisotropy or `flipY`
* after the initial use requires setting {@link Texture#needsUpdate} to `true`.
*
* @augments EventDispatcher
*/
var Texture = class Texture extends EventDispatcher {
	/**
	* Constructs a new texture.
	*
	* @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
	* @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
	* @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
	* @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
	* @param {number} [magFilter=LinearFilter] - The mag filter value.
	* @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
	* @param {number} [format=RGBAFormat] - The texture format.
	* @param {number} [type=UnsignedByteType] - The texture type.
	* @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
	* @param {string} [colorSpace=NoColorSpace] - The color space.
	*/
	constructor(image = Texture.DEFAULT_IMAGE, mapping = Texture.DEFAULT_MAPPING, wrapS = ClampToEdgeWrapping, wrapT = ClampToEdgeWrapping, magFilter = LinearFilter, minFilter = LinearMipmapLinearFilter, format = RGBAFormat, type = UnsignedByteType, anisotropy = Texture.DEFAULT_ANISOTROPY, colorSpace = "") {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isTexture = true;
		/**
		* The ID of the texture.
		*
		* @name Texture#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _textureId++ });
		/**
		* The UUID of the texture.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The name of the texture.
		*
		* @type {string}
		*/
		this.name = "";
		/**
		* The data definition of a texture. A reference to the data source can be
		* shared across textures. This is often useful in context of spritesheets
		* where multiple textures render the same data but with different texture
		* transformations.
		*
		* @type {TextureSource}
		*/
		this.source = new TextureSource(image);
		/**
		* An array holding user-defined mipmaps.
		*
		* @type {Array<Object>}
		*/
		this.mipmaps = [];
		/**
		* How the texture is applied to the object. The value `UVMapping`
		* is the default, where texture or uv coordinates are used to apply the map.
		*
		* @type {(UVMapping|CubeReflectionMapping|CubeRefractionMapping|EquirectangularReflectionMapping|EquirectangularRefractionMapping)}
		* @default UVMapping
		*/
		this.mapping = mapping;
		/**
		* Lets you select the uv attribute to map the texture to. `0` for `uv`,
		* `1` for `uv1`, `2` for `uv2` and `3` for `uv3`.
		*
		* @type {number}
		* @default 0
		*/
		this.channel = 0;
		/**
		* This defines how the texture is wrapped horizontally and corresponds to
		* *U* in UV mapping.
		*
		* @type {(RepeatWrapping|ClampToEdgeWrapping|MirroredRepeatWrapping)}
		* @default ClampToEdgeWrapping
		*/
		this.wrapS = wrapS;
		/**
		* This defines how the texture is wrapped vertically and corresponds to
		* *V* in UV mapping.
		*
		* @type {(RepeatWrapping|ClampToEdgeWrapping|MirroredRepeatWrapping)}
		* @default ClampToEdgeWrapping
		*/
		this.wrapT = wrapT;
		/**
		* How the texture is sampled when a texel covers more than one pixel.
		*
		* @type {(NearestFilter|NearestMipmapNearestFilter|NearestMipmapLinearFilter|LinearFilter|LinearMipmapNearestFilter|LinearMipmapLinearFilter)}
		* @default LinearFilter
		*/
		this.magFilter = magFilter;
		/**
		* How the texture is sampled when a texel covers less than one pixel.
		*
		* @type {(NearestFilter|NearestMipmapNearestFilter|NearestMipmapLinearFilter|LinearFilter|LinearMipmapNearestFilter|LinearMipmapLinearFilter)}
		* @default LinearMipmapLinearFilter
		*/
		this.minFilter = minFilter;
		/**
		* The number of samples taken along the axis through the pixel that has the
		* highest density of texels. By default, this value is `1`. A higher value
		* gives a less blurry result than a basic mipmap, at the cost of more
		* texture samples being used.
		*
		* @type {number}
		* @default Texture.DEFAULT_ANISOTROPY
		*/
		this.anisotropy = anisotropy;
		/**
		* The format of the texture.
		*
		* @type {number}
		* @default RGBAFormat
		*/
		this.format = format;
		/**
		* The default internal format is derived from {@link Texture#format} and {@link Texture#type} and
		* defines how the texture data is going to be stored on the GPU.
		*
		* This property allows to overwrite the default format.
		*
		* @type {?string}
		* @default null
		*/
		this.internalFormat = null;
		/**
		* The data type of the texture.
		*
		* @type {number}
		* @default UnsignedByteType
		*/
		this.type = type;
		/**
		* How much a single repetition of the texture is offset from the beginning,
		* in each direction U and V. Typical range is `0.0` to `1.0`.
		*
		* @type {Vector2}
		* @default (0,0)
		*/
		this.offset = new Vector2(0, 0);
		/**
		* How many times the texture is repeated across the surface, in each
		* direction U and V. If repeat is set greater than `1` in either direction,
		* the corresponding wrap parameter should also be set to `RepeatWrapping`
		* or `MirroredRepeatWrapping` to achieve the desired tiling effect.
		*
		* @type {Vector2}
		* @default (1,1)
		*/
		this.repeat = new Vector2(1, 1);
		/**
		* The point around which rotation occurs. A value of `(0.5, 0.5)` corresponds
		* to the center of the texture. Default is `(0, 0)`, the lower left.
		*
		* @type {Vector2}
		* @default (0,0)
		*/
		this.center = new Vector2(0, 0);
		/**
		* How much the texture is rotated around the center point, in radians.
		* Positive values are counter-clockwise.
		*
		* @type {number}
		* @default 0
		*/
		this.rotation = 0;
		/**
		* Whether to update the texture's uv-transformation {@link Texture#matrix}
		* from the properties {@link Texture#offset}, {@link Texture#repeat},
		* {@link Texture#rotation}, and {@link Texture#center}.
		*
		* Set this to `false` if you are specifying the uv-transform matrix directly.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixAutoUpdate = true;
		/**
		* The uv-transformation matrix of the texture.
		*
		* @type {Matrix3}
		*/
		this.matrix = new Matrix3();
		/**
		* Whether to generate mipmaps (if possible) for a texture.
		*
		* Set this to `false` if you are creating mipmaps manually.
		*
		* @type {boolean}
		* @default true
		*/
		this.generateMipmaps = true;
		/**
		* Whether the renderer regenerates the mipmaps automatically whenever the
		* texture is uploaded, rendered to or copied into. Set this to `false` to
		* pause the regeneration and write the mip levels yourself. Requires
		* {@link Texture#generateMipmaps}.
		*
		* @type {boolean}
		* @default true
		*/
		this.mipmapsAutoUpdate = true;
		/**
		* If set to `true`, the alpha channel, if present, is multiplied into the
		* color channels when the texture is uploaded to the GPU.
		*
		* Note that with `WebGLRenderer` and the WebGL backend of `WebGPURenderer` this property
		* has no effect when using `ImageBitmap`. You need to configure premultiply alpha on bitmap
		* creation instead. The WebGPU backend applies this property to `ImageBitmap` as well.
		*
		* @type {boolean}
		* @default false
		*/
		this.premultiplyAlpha = false;
		/**
		* If set to `true`, the texture is flipped along the vertical axis when
		* uploaded to the GPU.
		*
		* Note that with `WebGLRenderer` and the WebGL backend of `WebGPURenderer` this property
		* has no effect when using `ImageBitmap`. You need to configure the flip on bitmap
		* creation instead. The WebGPU backend applies this property to `ImageBitmap` as well.
		*
		* @type {boolean}
		* @default true
		*/
		this.flipY = true;
		/**
		* Specifies the alignment requirements for the start of each pixel row in memory.
		* The allowable values are `1` (byte-alignment), `2` (rows aligned to even-numbered bytes),
		* `4` (word-alignment), and `8` (rows start on double-word boundaries).
		*
		* @type {number}
		* @default 4
		*/
		this.unpackAlignment = 4;
		/**
		* Textures containing color data should be annotated with `SRGBColorSpace` or `LinearSRGBColorSpace`.
		*
		* @type {string}
		* @default NoColorSpace
		*/
		this.colorSpace = colorSpace;
		/**
		* An object that can be used to store custom data about the texture. It
		* should not hold references to functions as these will not be cloned.
		*
		* @type {Object}
		*/
		this.userData = {};
		/**
		* This can be used to only update parts of a data texture (for example, just a few rows).
		* Use the `addUpdateRange()` function to add ranges to this array.
		*
		* @type {Array<Object>}
		*/
		this.updateRanges = [];
		/**
		* This starts at `0` and counts how many times {@link Texture#needsUpdate} is set to `true`.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.version = 0;
		/**
		* A callback function, called when the texture is updated (e.g., when
		* {@link Texture#needsUpdate} has been set to true and then the texture is used).
		*
		* @type {?Function}
		* @default null
		*/
		this.onUpdate = null;
		/**
		* An optional back reference to the textures render target.
		*
		* @type {?(RenderTarget|WebGLRenderTarget)}
		* @default null
		*/
		this.renderTarget = null;
		/**
		* Indicates whether a texture belongs to a render target or not.
		*
		* @type {boolean}
		* @readonly
		* @default false
		*/
		this.isRenderTargetTexture = false;
		/**
		* Indicates if a texture should be handled like a texture array.
		*
		* @type {boolean}
		* @readonly
		* @default false
		*/
		this.isArrayTexture = image && image.depth && image.depth > 1 ? true : false;
		/**
		* Counts how many times {@link Texture#needsPMREMUpdate} was set to `true`. Used
		* by the renderer to detect when the PMREM of this texture must be regenerated.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.pmremVersion = 0;
		/**
		* Indicates whether this texture is a prefiltered cube environment map generated
		* by {@link PMREMGenerator}.
		*
		* @type {boolean}
		* @readonly
		* @default false
		*/
		this.isPMREMTexture = false;
		/**
		* Whether the texture should use one of the 16 bit integer formats which are normalized
		* to [0, 1] or [-1, 1] (depending on signed/unsigned) when sampled.
		*
		* @type {boolean}
		* @default false
		*/
		this.normalized = false;
	}
	/**
	* The width of the texture in pixels. Returns `0` for cube textures (whose
	* `image` is an array) and when no image is set.
	*/
	get width() {
		return this.source.getSize(_tempVec3).x;
	}
	/**
	* The height of the texture in pixels. Returns `0` for cube textures (whose
	* `image` is an array) and when no image is set.
	*/
	get height() {
		return this.source.getSize(_tempVec3).y;
	}
	/**
	* The depth of the texture in pixels, read from `image.depth`. Returns `0` if the
	* image has no depth, e.g. for cube textures and image, canvas or video sources.
	*/
	get depth() {
		return this.source.getSize(_tempVec3).z;
	}
	/**
	* The image object holding the texture data.
	*
	* @type {?Object}
	*/
	get image() {
		return this.source.data;
	}
	set image(value) {
		this.source.data = value;
	}
	/**
	* Updates the texture transformation matrix from the properties {@link Texture#offset},
	* {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
	*/
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	/**
	* Adds a range of data in the data texture to be updated on the GPU.
	*
	* Update ranges assume four components per texel, so they currently only work with `RGBAFormat`.
	* Each range must stay within a single row of the texture. To update several rows, add one
	* range per row. Update ranges are only supported in `WebGLRenderer`.
	*
	* @param {number} start - Index of the first array element to update.
	* @param {number} count - The number of array elements to update.
	*/
	addUpdateRange(start, count) {
		this.updateRanges.push({
			start,
			count
		});
	}
	/**
	* Clears the update ranges.
	*/
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	/**
	* Returns a new texture with copied values from this instance.
	*
	* @return {Texture} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Copies the values of the given texture to this instance.
	*
	* @param {Texture} source - The texture to copy.
	* @return {Texture} A reference to this instance.
	*/
	copy(source) {
		this.name = source.name;
		this.source = source.source;
		this.mipmaps = source.mipmaps.slice(0);
		this.mapping = source.mapping;
		this.channel = source.channel;
		this.wrapS = source.wrapS;
		this.wrapT = source.wrapT;
		this.magFilter = source.magFilter;
		this.minFilter = source.minFilter;
		this.anisotropy = source.anisotropy;
		this.format = source.format;
		this.internalFormat = source.internalFormat;
		this.type = source.type;
		this.normalized = source.normalized;
		this.offset.copy(source.offset);
		this.repeat.copy(source.repeat);
		this.center.copy(source.center);
		this.rotation = source.rotation;
		this.matrixAutoUpdate = source.matrixAutoUpdate;
		this.matrix.copy(source.matrix);
		this.generateMipmaps = source.generateMipmaps;
		this.mipmapsAutoUpdate = source.mipmapsAutoUpdate;
		this.premultiplyAlpha = source.premultiplyAlpha;
		this.flipY = source.flipY;
		this.unpackAlignment = source.unpackAlignment;
		this.colorSpace = source.colorSpace;
		this.renderTarget = source.renderTarget;
		this.isRenderTargetTexture = source.isRenderTargetTexture;
		this.isPMREMTexture = source.isPMREMTexture;
		this.isArrayTexture = source.isArrayTexture;
		this.userData = JSON.parse(JSON.stringify(source.userData));
		this.needsUpdate = true;
		return this;
	}
	/**
	* Sets this texture's properties based on `values`.
	* @param {Object} values - A container with texture parameters.
	*/
	setValues(values) {
		for (const key in values) {
			const newValue = values[key];
			if (newValue === void 0) {
				warn(`Texture.setValues(): parameter '${key}' has value of undefined.`);
				continue;
			}
			const currentValue = this[key];
			if (currentValue === void 0) {
				warn(`Texture.setValues(): property '${key}' does not exist.`);
				continue;
			}
			if (currentValue && newValue && currentValue.isVector2 && newValue.isVector2) currentValue.copy(newValue);
			else if (currentValue && newValue && currentValue.isVector3 && newValue.isVector3) currentValue.copy(newValue);
			else if (currentValue && newValue && currentValue.isMatrix3 && newValue.isMatrix3) currentValue.copy(newValue);
			else this[key] = newValue;
		}
	}
	/**
	* Serializes the texture into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized texture.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		if (!isRootObject && meta.textures[this.uuid] !== void 0) return meta.textures[this.uuid];
		const output = {
			metadata: {
				version: 4.7,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			image: this.source.toJSON(meta).uuid,
			mapping: this.mapping,
			channel: this.channel,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			internalFormat: this.internalFormat,
			type: this.type,
			normalized: this.normalized,
			colorSpace: this.colorSpace,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			generateMipmaps: this.generateMipmaps,
			mipmapsAutoUpdate: this.mipmapsAutoUpdate,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		if (Object.keys(this.userData).length > 0) output.userData = this.userData;
		if (!isRootObject) meta.textures[this.uuid] = output;
		return output;
	}
	/**
	* Frees the GPU-related resources allocated by this instance. Call this
	* method whenever this instance is no longer used in your app.
	*
	* Textures that belong to a render target are managed by the render target.
	* Calling this method on such a texture only dispatches the dispose event but
	* does not free any GPU resources. Use {@link RenderTarget#dispose} instead.
	*
	* @fires Texture#dispose
	*/
	dispose() {
		/**
		* Fires when the texture has been disposed of.
		*
		* @event Texture#dispose
		* @type {Object}
		*/
		this.dispatchEvent({ type: "dispose" });
	}
	/**
	* Transforms the given uv vector with the textures uv transformation matrix.
	*
	* @param {Vector2} uv - The uv vector.
	* @return {Vector2} The transformed uv vector.
	*/
	transformUv(uv) {
		if (this.mapping !== 300) return uv;
		uv.applyMatrix3(this.matrix);
		if (uv.x < 0 || uv.x > 1) switch (this.wrapS) {
			case RepeatWrapping:
				uv.x = uv.x - Math.floor(uv.x);
				break;
			case ClampToEdgeWrapping:
				uv.x = uv.x < 0 ? 0 : 1;
				break;
			case MirroredRepeatWrapping: if (Math.abs(Math.floor(uv.x) % 2) === 1) uv.x = Math.ceil(uv.x) - uv.x;
			else uv.x = uv.x - Math.floor(uv.x);
		}
		if (uv.y < 0 || uv.y > 1) switch (this.wrapT) {
			case RepeatWrapping:
				uv.y = uv.y - Math.floor(uv.y);
				break;
			case ClampToEdgeWrapping:
				uv.y = uv.y < 0 ? 0 : 1;
				break;
			case MirroredRepeatWrapping: if (Math.abs(Math.floor(uv.y) % 2) === 1) uv.y = Math.ceil(uv.y) - uv.y;
			else uv.y = uv.y - Math.floor(uv.y);
		}
		if (this.flipY) uv.y = 1 - uv.y;
		return uv;
	}
	/**
	* Setting this property to `true` indicates the engine the texture
	* must be updated in the next render. This triggers a texture upload
	* to the GPU and ensures correct texture parameter configuration.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsUpdate(value) {
		if (value === true) {
			this.version++;
			this.source.needsUpdate = true;
		}
	}
	/**
	* Setting this property to `true` indicates the engine the PMREM
	* must be regenerated. Note that `WebGLRenderer` only honors this
	* property for render target textures.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsPMREMUpdate(value) {
		if (value === true) this.pmremVersion++;
	}
};
/**
* The default image for all textures.
*
* @static
* @type {?Image}
* @default null
*/
Texture.DEFAULT_IMAGE = null;
/**
* The default mapping for all textures.
*
* @static
* @type {number}
* @default UVMapping
*/
Texture.DEFAULT_MAPPING = 300;
/**
* The default anisotropy value for all textures.
*
* @static
* @type {number}
* @default 1
*/
Texture.DEFAULT_ANISOTROPY = 1;
/**
* Class representing a 4D vector. A 4D vector is an ordered quadruplet of numbers
* (labeled x, y, z and w), which can be used to represent a number of things, such as:
*
* - A point in 4D space.
* - A direction and length in 4D space. In three.js the length will
* always be the Euclidean distance(straight-line distance) from `(0, 0, 0, 0)` to `(x, y, z, w)`
* and the direction is also measured from `(0, 0, 0, 0)` towards `(x, y, z, w)`.
* - Any arbitrary ordered quadruplet of numbers.
*
* There are other things a 4D vector can be used to represent, however these
* are the most common uses in *three.js*.
*
* Iterating through a vector instance will yield its components `(x, y, z, w)` in
* the corresponding order.
* ```js
* const a = new THREE.Vector4( 0, 1, 0, 0 );
*
* //no arguments; will be initialised to (0, 0, 0, 1)
* const b = new THREE.Vector4( );
*
* const d = a.dot( b );
* ```
*/
var Vector4 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isVector4 = true;
	}
	/**
	* Constructs a new 4D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	* @param {number} [z=0] - The z value of this vector.
	* @param {number} [w=1] - The w value of this vector.
	*/
	constructor(x = 0, y = 0, z = 0, w = 1) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
		/**
		* The z value of this vector.
		*
		* @type {number}
		*/
		this.z = z;
		/**
		* The w value of this vector.
		*
		* @type {number}
		*/
		this.w = w;
	}
	/**
	* Alias for {@link Vector4#z}.
	*
	* @type {number}
	*/
	get width() {
		return this.z;
	}
	set width(value) {
		this.z = value;
	}
	/**
	* Alias for {@link Vector4#w}.
	*
	* @type {number}
	*/
	get height() {
		return this.w;
	}
	set height(value) {
		this.w = value;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @param {number} z - The value of the z component.
	* @param {number} w - The value of the w component.
	* @return {Vector4} A reference to this vector.
	*/
	set(x, y, z, w) {
		this.x = x;
		this.y = y;
		this.z = z;
		this.w = w;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector4} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		this.z = scalar;
		this.w = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value
	*
	* @param {number} x - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value
	*
	* @param {number} y - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Sets the vector's z component to the given value
	*
	* @param {number} z - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setZ(z) {
		this.z = z;
		return this;
	}
	/**
	* Sets the vector's w component to the given value
	*
	* @param {number} w - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setW(w) {
		this.w = w;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y,
	* `2` equals to z, `3` equals to w.
	* @param {number} value - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			case 2:
				this.z = value;
				break;
			case 3:
				this.w = value;
				break;
			default: throw new Error("THREE.Vector4: index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y,
	* `2` equals to z, `3` equals to w.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			case 3: return this.w;
			default: throw new Error("THREE.Vector4: index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector4} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y, this.z, this.w);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector3|Vector4} v - The vector to copy.
	* @return {Vector4} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		this.z = v.z;
		this.w = v.w !== void 0 ? v.w : 1;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector4} v - The vector to add.
	* @return {Vector4} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		this.z += v.z;
		this.w += v.w;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector4} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		this.z += s;
		this.w += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector4} a - The first vector.
	* @param {Vector4} b - The second vector.
	* @return {Vector4} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		this.z = a.z + b.z;
		this.w = a.w + b.w;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector4} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector4} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		this.z += v.z * s;
		this.w += v.w * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector4} v - The vector to subtract.
	* @return {Vector4} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		this.z -= v.z;
		this.w -= v.w;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector4} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		this.z -= s;
		this.w -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector4} a - The first vector.
	* @param {Vector4} b - The second vector.
	* @return {Vector4} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		this.z = a.z - b.z;
		this.w = a.w - b.w;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector4} v - The vector to multiply.
	* @return {Vector4} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		this.z *= v.z;
		this.w *= v.w;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector4} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		this.z *= scalar;
		this.w *= scalar;
		return this;
	}
	/**
	* Multiplies this vector with the given 4x4 matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector4} A reference to this vector.
	*/
	applyMatrix4(m) {
		const x = this.x, y = this.y, z = this.z, w = this.w;
		const e = m.elements;
		this.x = e[0] * x + e[4] * y + e[8] * z + e[12] * w;
		this.y = e[1] * x + e[5] * y + e[9] * z + e[13] * w;
		this.z = e[2] * x + e[6] * y + e[10] * z + e[14] * w;
		this.w = e[3] * x + e[7] * y + e[11] * z + e[15] * w;
		return this;
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector4} v - The vector to divide.
	* @return {Vector4} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		this.z /= v.z;
		this.w /= v.w;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector4} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* Sets the x, y and z components of this
	* vector to the quaternion's axis and w to the angle.
	*
	* @param {Quaternion} q - The Quaternion to set.
	* @return {Vector4} A reference to this vector.
	*/
	setAxisAngleFromQuaternion(q) {
		const qw = clamp(q.w, -1, 1);
		this.w = 2 * Math.acos(qw);
		const s = Math.sqrt(1 - qw * qw);
		if (s < 1e-4) {
			this.x = 1;
			this.y = 0;
			this.z = 0;
		} else {
			this.x = q.x / s;
			this.y = q.y / s;
			this.z = q.z / s;
		}
		return this;
	}
	/**
	* Sets the x, y and z components of this
	* vector to the axis of rotation and w to the angle.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
	* @return {Vector4} A reference to this vector.
	*/
	setAxisAngleFromRotationMatrix(m) {
		let angle, x, y, z;
		const epsilon = .01, epsilon2 = .1, te = m.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10];
		if (Math.abs(m12 - m21) < epsilon && Math.abs(m13 - m31) < epsilon && Math.abs(m23 - m32) < epsilon) {
			if (Math.abs(m12 + m21) < epsilon2 && Math.abs(m13 + m31) < epsilon2 && Math.abs(m23 + m32) < epsilon2 && Math.abs(m11 + m22 + m33 - 3) < epsilon2) {
				this.set(1, 0, 0, 0);
				return this;
			}
			angle = Math.PI;
			const xx = (m11 + 1) / 2;
			const yy = (m22 + 1) / 2;
			const zz = (m33 + 1) / 2;
			const xy = (m12 + m21) / 4;
			const xz = (m13 + m31) / 4;
			const yz = (m23 + m32) / 4;
			if (xx > yy && xx > zz) {
				if (xx < epsilon) {
					x = 0;
					y = .707106781;
					z = .707106781;
				} else {
					x = Math.sqrt(xx);
					y = xy / x;
					z = xz / x;
				}
			} else if (yy > zz) {
				if (yy < epsilon) {
					x = .707106781;
					y = 0;
					z = .707106781;
				} else {
					y = Math.sqrt(yy);
					x = xy / y;
					z = yz / y;
				}
			} else if (zz < epsilon) {
				x = .707106781;
				y = .707106781;
				z = 0;
			} else {
				z = Math.sqrt(zz);
				x = xz / z;
				y = yz / z;
			}
			this.set(x, y, z, angle);
			return this;
		}
		let s = Math.sqrt((m32 - m23) * (m32 - m23) + (m13 - m31) * (m13 - m31) + (m21 - m12) * (m21 - m12));
		if (Math.abs(s) < .001) s = 1;
		this.x = (m32 - m23) / s;
		this.y = (m13 - m31) / s;
		this.z = (m21 - m12) / s;
		this.w = Math.acos((m11 + m22 + m33 - 1) / 2);
		return this;
	}
	/**
	* Sets the vector components to the position elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector4} A reference to this vector.
	*/
	setFromMatrixPosition(m) {
		const e = m.elements;
		this.x = e[12];
		this.y = e[13];
		this.z = e[14];
		this.w = e[15];
		return this;
	}
	/**
	* If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector4} v - The vector.
	* @return {Vector4} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		this.z = Math.min(this.z, v.z);
		this.w = Math.min(this.w, v.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w value is less than the given vector's x, y, z or w
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector4} v - The vector.
	* @return {Vector4} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		this.z = Math.max(this.z, v.z);
		this.w = Math.max(this.w, v.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
	* value, it is replaced by the corresponding value.
	* If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector4} min - The minimum x, y and z values.
	* @param {Vector4} max - The maximum x, y and z values in the desired range.
	* @return {Vector4} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp(this.x, min.x, max.x);
		this.y = clamp(this.y, min.y, max.y);
		this.z = clamp(this.z, min.z, max.z);
		this.w = clamp(this.w, min.w, max.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x, y, z or w values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector4} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp(this.x, minVal, maxVal);
		this.y = clamp(this.y, minVal, maxVal);
		this.z = clamp(this.z, minVal, maxVal);
		this.w = clamp(this.w, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector4} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		this.z = Math.floor(this.z);
		this.w = Math.floor(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		this.z = Math.ceil(this.z);
		this.w = Math.ceil(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector4} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		this.z = Math.round(this.z);
		this.w = Math.round(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		this.z = Math.trunc(this.z);
		this.w = Math.trunc(this.w);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
	*
	* @return {Vector4} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		this.z = -this.z;
		this.w = -this.w;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector4} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y + this.z * v.z + this.w * v.w;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector4} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector4} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector4} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector4} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		this.z += (v.z - this.z) * alpha;
		this.w += (v.w - this.w) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector4} v1 - The first vector.
	* @param {Vector4} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector4} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		this.z = v1.z + (v2.z - v1.z) * alpha;
		this.w = v1.w + (v2.w - v1.w) * alpha;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector4} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y && v.z === this.z && v.w === this.w;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
	* z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector4} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		this.z = array[offset + 2];
		this.w = array[offset + 3];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		array[offset + 2] = this.z;
		array[offset + 3] = this.w;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector4} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		this.z = attribute.getZ(index);
		this.w = attribute.getW(index);
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector4} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		this.z = Math.random();
		this.w = Math.random();
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
		yield this.z;
		yield this.w;
	}
};
/**
* Represents a 4x4 matrix.
*
* The most common use of a 4x4 matrix in 3D computer graphics is as a transformation matrix.
* For an introduction to transformation matrices as used in WebGL, check out [this tutorial](https://www.opengl-tutorial.org/beginners-tutorials/tutorial-3-matrices)
*
* This allows a 3D vector representing a point in 3D space to undergo
* transformations such as translation, rotation, shear, scale, reflection,
* orthogonal or perspective projection and so on, by being multiplied by the
* matrix. This is known as `applying` the matrix to the vector.
*
* A Note on Row-Major and Column-Major Ordering:
*
* The constructor and {@link Matrix4#set} method take arguments in
* [row-major](https://en.wikipedia.org/wiki/Row-_and_column-major_order#Column-major_order)
* order, while internally they are stored in the {@link Matrix4#elements} array in column-major order.
* This means that calling:
* ```js
* const m = new THREE.Matrix4();
* m.set( 11, 12, 13, 14,
*        21, 22, 23, 24,
*        31, 32, 33, 34,
*        41, 42, 43, 44 );
* ```
* will result in the elements array containing:
* ```js
* m.elements = [ 11, 21, 31, 41,
*                12, 22, 32, 42,
*                13, 23, 33, 43,
*                14, 24, 34, 44 ];
* ```
* and internally all calculations are performed using column-major ordering.
* However, as the actual ordering makes no difference mathematically and
* most people are used to thinking about matrices in row-major order, the
* three.js documentation shows matrices in row-major order. Just bear in
* mind that if you are reading the source code, you'll have to take the
* transpose of any matrices outlined here to make sense of the calculations.
*/
var Matrix4 = class Matrix4 {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isMatrix4 = true;
	}
	/**
	* Constructs a new 4x4 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n14] - 1-4 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n24] - 2-4 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @param {number} [n34] - 3-4 matrix element.
	* @param {number} [n41] - 4-1 matrix element.
	* @param {number} [n42] - 4-2 matrix element.
	* @param {number} [n43] - 4-3 matrix element.
	* @param {number} [n44] - 4-4 matrix element.
	*/
	constructor(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44);
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n14] - 1-4 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n24] - 2-4 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @param {number} [n34] - 3-4 matrix element.
	* @param {number} [n41] - 4-1 matrix element.
	* @param {number} [n42] - 4-2 matrix element.
	* @param {number} [n43] - 4-3 matrix element.
	* @param {number} [n44] - 4-4 matrix element.
	* @return {Matrix4} A reference to this matrix.
	*/
	set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
		const te = this.elements;
		te[0] = n11;
		te[4] = n12;
		te[8] = n13;
		te[12] = n14;
		te[1] = n21;
		te[5] = n22;
		te[9] = n23;
		te[13] = n24;
		te[2] = n31;
		te[6] = n32;
		te[10] = n33;
		te[14] = n34;
		te[3] = n41;
		te[7] = n42;
		te[11] = n43;
		te[15] = n44;
		return this;
	}
	/**
	* Sets this matrix to the 4x4 identity matrix.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Returns a matrix with copied values from this instance.
	*
	* @return {Matrix4} A clone of this instance.
	*/
	clone() {
		return new Matrix4().fromArray(this.elements);
	}
	/**
	* Copies the values of the given matrix to this instance.
	*
	* @param {Matrix4} m - The matrix to copy.
	* @return {Matrix4} A reference to this matrix.
	*/
	copy(m) {
		const te = this.elements;
		const me = m.elements;
		te[0] = me[0];
		te[1] = me[1];
		te[2] = me[2];
		te[3] = me[3];
		te[4] = me[4];
		te[5] = me[5];
		te[6] = me[6];
		te[7] = me[7];
		te[8] = me[8];
		te[9] = me[9];
		te[10] = me[10];
		te[11] = me[11];
		te[12] = me[12];
		te[13] = me[13];
		te[14] = me[14];
		te[15] = me[15];
		return this;
	}
	/**
	* Copies the translation component of the given matrix
	* into this matrix's translation component.
	*
	* @param {Matrix4} m - The matrix to copy the translation component.
	* @return {Matrix4} A reference to this matrix.
	*/
	copyPosition(m) {
		const te = this.elements, me = m.elements;
		te[12] = me[12];
		te[13] = me[13];
		te[14] = me[14];
		return this;
	}
	/**
	* Sets the upper-left 3x3 elements of this matrix to the values of the given 3x3 matrix
	* and the remaining elements to the identity (the translation is reset).
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	setFromMatrix3(m) {
		const me = m.elements;
		this.set(me[0], me[3], me[6], 0, me[1], me[4], me[7], 0, me[2], me[5], me[8], 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Extracts the basis vectors of this matrix into the three vectors provided.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	extractBasis(xAxis, yAxis, zAxis) {
		if (this.determinantAffine() === 0) {
			xAxis.set(1, 0, 0);
			yAxis.set(0, 1, 0);
			zAxis.set(0, 0, 1);
			return this;
		}
		xAxis.setFromMatrixColumn(this, 0);
		yAxis.setFromMatrixColumn(this, 1);
		zAxis.setFromMatrixColumn(this, 2);
		return this;
	}
	/**
	* Sets the given basis vectors to this matrix.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeBasis(xAxis, yAxis, zAxis) {
		this.set(xAxis.x, yAxis.x, zAxis.x, 0, xAxis.y, yAxis.y, zAxis.y, 0, xAxis.z, yAxis.z, zAxis.z, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Extracts the rotation component of the given matrix
	* into this matrix's rotation component.
	*
	* Note: This method does not support reflection matrices.
	*
	* @param {Matrix4} m - The matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	extractRotation(m) {
		if (m.determinantAffine() === 0) return this.identity();
		const te = this.elements;
		const me = m.elements;
		const scaleX = 1 / _v1$7.setFromMatrixColumn(m, 0).length();
		const scaleY = 1 / _v1$7.setFromMatrixColumn(m, 1).length();
		const scaleZ = 1 / _v1$7.setFromMatrixColumn(m, 2).length();
		te[0] = me[0] * scaleX;
		te[1] = me[1] * scaleX;
		te[2] = me[2] * scaleX;
		te[3] = 0;
		te[4] = me[4] * scaleY;
		te[5] = me[5] * scaleY;
		te[6] = me[6] * scaleY;
		te[7] = 0;
		te[8] = me[8] * scaleZ;
		te[9] = me[9] * scaleZ;
		te[10] = me[10] * scaleZ;
		te[11] = 0;
		te[12] = 0;
		te[13] = 0;
		te[14] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Sets the rotation component (the upper left 3x3 matrix) of this matrix to
	* the rotation specified by the given Euler angles. The rest of
	* the matrix is set to the identity. Depending on the {@link Euler#order},
	* there are six possible outcomes. See [this page](https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix)
	* for a complete list.
	*
	* @param {Euler} euler - The Euler angles.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationFromEuler(euler) {
		const te = this.elements;
		const x = euler.x, y = euler.y, z = euler.z;
		const a = Math.cos(x), b = Math.sin(x);
		const c = Math.cos(y), d = Math.sin(y);
		const e = Math.cos(z), f = Math.sin(z);
		if (euler.order === "XYZ") {
			const ae = a * e, af = a * f, be = b * e, bf = b * f;
			te[0] = c * e;
			te[4] = -c * f;
			te[8] = d;
			te[1] = af + be * d;
			te[5] = ae - bf * d;
			te[9] = -b * c;
			te[2] = bf - ae * d;
			te[6] = be + af * d;
			te[10] = a * c;
		} else if (euler.order === "YXZ") {
			const ce = c * e, cf = c * f, de = d * e, df = d * f;
			te[0] = ce + df * b;
			te[4] = de * b - cf;
			te[8] = a * d;
			te[1] = a * f;
			te[5] = a * e;
			te[9] = -b;
			te[2] = cf * b - de;
			te[6] = df + ce * b;
			te[10] = a * c;
		} else if (euler.order === "ZXY") {
			const ce = c * e, cf = c * f, de = d * e, df = d * f;
			te[0] = ce - df * b;
			te[4] = -a * f;
			te[8] = de + cf * b;
			te[1] = cf + de * b;
			te[5] = a * e;
			te[9] = df - ce * b;
			te[2] = -a * d;
			te[6] = b;
			te[10] = a * c;
		} else if (euler.order === "ZYX") {
			const ae = a * e, af = a * f, be = b * e, bf = b * f;
			te[0] = c * e;
			te[4] = be * d - af;
			te[8] = ae * d + bf;
			te[1] = c * f;
			te[5] = bf * d + ae;
			te[9] = af * d - be;
			te[2] = -d;
			te[6] = b * c;
			te[10] = a * c;
		} else if (euler.order === "YZX") {
			const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
			te[0] = c * e;
			te[4] = bd - ac * f;
			te[8] = bc * f + ad;
			te[1] = f;
			te[5] = a * e;
			te[9] = -b * e;
			te[2] = -d * e;
			te[6] = ad * f + bc;
			te[10] = ac - bd * f;
		} else if (euler.order === "XZY") {
			const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
			te[0] = c * e;
			te[4] = -f;
			te[8] = d * e;
			te[1] = ac * f + bd;
			te[5] = a * e;
			te[9] = ad * f - bc;
			te[2] = bc * f - ad;
			te[6] = b * e;
			te[10] = bd * f + ac;
		}
		te[3] = 0;
		te[7] = 0;
		te[11] = 0;
		te[12] = 0;
		te[13] = 0;
		te[14] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Sets the rotation component of this matrix to the rotation specified by
	* the given Quaternion as outlined [here](https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion)
	* The rest of the matrix is set to the identity.
	*
	* @param {Quaternion} q - The Quaternion.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationFromQuaternion(q) {
		return this.compose(_zero, q, _one);
	}
	/**
	* Sets the rotation component of the transformation matrix, looking from `eye` towards
	* `target`, and oriented by the up-direction. Following the camera convention, the
	* negative z-axis of the result points towards `target`. The translation is not modified.
	*
	* @param {Vector3} eye - The eye vector.
	* @param {Vector3} target - The target vector.
	* @param {Vector3} up - The up vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	lookAt(eye, target, up) {
		const te = this.elements;
		_z.subVectors(eye, target);
		if (_z.lengthSq() === 0) _z.z = 1;
		_z.normalize();
		_x.crossVectors(up, _z);
		if (_x.lengthSq() === 0) {
			if (Math.abs(up.z) === 1) _z.x += 1e-4;
			else _z.z += 1e-4;
			_z.normalize();
			_x.crossVectors(up, _z);
		}
		_x.normalize();
		_y.crossVectors(_z, _x);
		te[0] = _x.x;
		te[4] = _y.x;
		te[8] = _z.x;
		te[1] = _x.y;
		te[5] = _y.y;
		te[9] = _z.y;
		te[2] = _x.z;
		te[6] = _y.z;
		te[10] = _z.z;
		return this;
	}
	/**
	* Post-multiplies this matrix by the given 4x4 matrix.
	*
	* @param {Matrix4} m - The matrix to multiply with.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiply(m) {
		return this.multiplyMatrices(this, m);
	}
	/**
	* Pre-multiplies this matrix by the given 4x4 matrix.
	*
	* @param {Matrix4} m - The matrix to multiply with.
	* @return {Matrix4} A reference to this matrix.
	*/
	premultiply(m) {
		return this.multiplyMatrices(m, this);
	}
	/**
	* Multiples the given 4x4 matrices and stores the result
	* in this matrix.
	*
	* @param {Matrix4} a - The first matrix.
	* @param {Matrix4} b - The second matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiplyMatrices(a, b) {
		const ae = a.elements;
		const be = b.elements;
		const te = this.elements;
		const a11 = ae[0], a12 = ae[4], a13 = ae[8], a14 = ae[12];
		const a21 = ae[1], a22 = ae[5], a23 = ae[9], a24 = ae[13];
		const a31 = ae[2], a32 = ae[6], a33 = ae[10], a34 = ae[14];
		const a41 = ae[3], a42 = ae[7], a43 = ae[11], a44 = ae[15];
		const b11 = be[0], b12 = be[4], b13 = be[8], b14 = be[12];
		const b21 = be[1], b22 = be[5], b23 = be[9], b24 = be[13];
		const b31 = be[2], b32 = be[6], b33 = be[10], b34 = be[14];
		const b41 = be[3], b42 = be[7], b43 = be[11], b44 = be[15];
		te[0] = a11 * b11 + a12 * b21 + a13 * b31 + a14 * b41;
		te[4] = a11 * b12 + a12 * b22 + a13 * b32 + a14 * b42;
		te[8] = a11 * b13 + a12 * b23 + a13 * b33 + a14 * b43;
		te[12] = a11 * b14 + a12 * b24 + a13 * b34 + a14 * b44;
		te[1] = a21 * b11 + a22 * b21 + a23 * b31 + a24 * b41;
		te[5] = a21 * b12 + a22 * b22 + a23 * b32 + a24 * b42;
		te[9] = a21 * b13 + a22 * b23 + a23 * b33 + a24 * b43;
		te[13] = a21 * b14 + a22 * b24 + a23 * b34 + a24 * b44;
		te[2] = a31 * b11 + a32 * b21 + a33 * b31 + a34 * b41;
		te[6] = a31 * b12 + a32 * b22 + a33 * b32 + a34 * b42;
		te[10] = a31 * b13 + a32 * b23 + a33 * b33 + a34 * b43;
		te[14] = a31 * b14 + a32 * b24 + a33 * b34 + a34 * b44;
		te[3] = a41 * b11 + a42 * b21 + a43 * b31 + a44 * b41;
		te[7] = a41 * b12 + a42 * b22 + a43 * b32 + a44 * b42;
		te[11] = a41 * b13 + a42 * b23 + a43 * b33 + a44 * b43;
		te[15] = a41 * b14 + a42 * b24 + a43 * b34 + a44 * b44;
		return this;
	}
	/**
	* Multiplies every component of the matrix by the given scalar.
	*
	* @param {number} s - The scalar.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiplyScalar(s) {
		const te = this.elements;
		te[0] *= s;
		te[4] *= s;
		te[8] *= s;
		te[12] *= s;
		te[1] *= s;
		te[5] *= s;
		te[9] *= s;
		te[13] *= s;
		te[2] *= s;
		te[6] *= s;
		te[10] *= s;
		te[14] *= s;
		te[3] *= s;
		te[7] *= s;
		te[11] *= s;
		te[15] *= s;
		return this;
	}
	/**
	* Computes and returns the determinant of this matrix.
	*
	* @return {number} The determinant.
	*/
	determinant() {
		const te = this.elements;
		const n11 = te[0], n12 = te[4], n13 = te[8], n14 = te[12];
		const n21 = te[1], n22 = te[5], n23 = te[9], n24 = te[13];
		const n31 = te[2], n32 = te[6], n33 = te[10], n34 = te[14];
		const n41 = te[3], n42 = te[7], n43 = te[11], n44 = te[15];
		const t11 = n23 * n34 - n24 * n33;
		const t12 = n22 * n34 - n24 * n32;
		const t13 = n22 * n33 - n23 * n32;
		const t21 = n21 * n34 - n24 * n31;
		const t22 = n21 * n33 - n23 * n31;
		const t23 = n21 * n32 - n22 * n31;
		return n11 * (n42 * t11 - n43 * t12 + n44 * t13) - n12 * (n41 * t11 - n43 * t21 + n44 * t22) + n13 * (n41 * t12 - n42 * t21 + n44 * t23) - n14 * (n41 * t13 - n42 * t22 + n43 * t23);
	}
	/**
	* Computes and returns the determinant of the 4x4 matrix, but assumes the
	* matrix is affine, saving some computations.
	*
	* For affine matrices (like an object's world matrix), this value equals the
	* full 4x4 {@link Matrix4#determinant} but is cheaper to compute.
	*
	* Assumes the bottom row is [0, 0, 0, 1].
	*
	* @return {number} The determinant of the matrix.
	*/
	determinantAffine() {
		const te = this.elements;
		const n11 = te[0], n12 = te[4], n13 = te[8];
		const n21 = te[1], n22 = te[5], n23 = te[9];
		const n31 = te[2], n32 = te[6], n33 = te[10];
		return n11 * (n22 * n33 - n23 * n32) - n12 * (n21 * n33 - n23 * n31) + n13 * (n21 * n32 - n22 * n31);
	}
	/**
	* Transposes this matrix in place.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	transpose() {
		const te = this.elements;
		let tmp;
		tmp = te[1];
		te[1] = te[4];
		te[4] = tmp;
		tmp = te[2];
		te[2] = te[8];
		te[8] = tmp;
		tmp = te[6];
		te[6] = te[9];
		te[9] = tmp;
		tmp = te[3];
		te[3] = te[12];
		te[12] = tmp;
		tmp = te[7];
		te[7] = te[13];
		te[13] = tmp;
		tmp = te[11];
		te[11] = te[14];
		te[14] = tmp;
		return this;
	}
	/**
	* Sets the position component for this matrix from the given vector,
	* without affecting the rest of the matrix.
	*
	* @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
	* @param {number} y - The y component of the vector.
	* @param {number} z - The z component of the vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	setPosition(x, y, z) {
		const te = this.elements;
		if (x.isVector3) {
			te[12] = x.x;
			te[13] = x.y;
			te[14] = x.z;
		} else {
			te[12] = x;
			te[13] = y;
			te[14] = z;
		}
		return this;
	}
	/**
	* Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
	* You can not invert with a determinant of zero. If you attempt this, the method produces
	* a zero matrix instead.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	invert() {
		const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n41 = te[3], n12 = te[4], n22 = te[5], n32 = te[6], n42 = te[7], n13 = te[8], n23 = te[9], n33 = te[10], n43 = te[11], n14 = te[12], n24 = te[13], n34 = te[14], n44 = te[15], t1 = n11 * n22 - n21 * n12, t2 = n11 * n32 - n31 * n12, t3 = n11 * n42 - n41 * n12, t4 = n21 * n32 - n31 * n22, t5 = n21 * n42 - n41 * n22, t6 = n31 * n42 - n41 * n32, t7 = n13 * n24 - n23 * n14, t8 = n13 * n34 - n33 * n14, t9 = n13 * n44 - n43 * n14, t10 = n23 * n34 - n33 * n24, t11 = n23 * n44 - n43 * n24, t12 = n33 * n44 - n43 * n34;
		const det = t1 * t12 - t2 * t11 + t3 * t10 + t4 * t9 - t5 * t8 + t6 * t7;
		if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		const detInv = 1 / det;
		te[0] = (n22 * t12 - n32 * t11 + n42 * t10) * detInv;
		te[1] = (n31 * t11 - n21 * t12 - n41 * t10) * detInv;
		te[2] = (n24 * t6 - n34 * t5 + n44 * t4) * detInv;
		te[3] = (n33 * t5 - n23 * t6 - n43 * t4) * detInv;
		te[4] = (n32 * t9 - n12 * t12 - n42 * t8) * detInv;
		te[5] = (n11 * t12 - n31 * t9 + n41 * t8) * detInv;
		te[6] = (n34 * t3 - n14 * t6 - n44 * t2) * detInv;
		te[7] = (n13 * t6 - n33 * t3 + n43 * t2) * detInv;
		te[8] = (n12 * t11 - n22 * t9 + n42 * t7) * detInv;
		te[9] = (n21 * t9 - n11 * t11 - n41 * t7) * detInv;
		te[10] = (n14 * t5 - n24 * t3 + n44 * t1) * detInv;
		te[11] = (n23 * t3 - n13 * t5 - n43 * t1) * detInv;
		te[12] = (n22 * t8 - n12 * t10 - n32 * t7) * detInv;
		te[13] = (n11 * t10 - n21 * t8 + n31 * t7) * detInv;
		te[14] = (n24 * t2 - n14 * t4 - n34 * t1) * detInv;
		te[15] = (n13 * t4 - n23 * t2 + n33 * t1) * detInv;
		return this;
	}
	/**
	* Scales each of the first three columns of this matrix by the corresponding component of the given vector.
	*
	* @param {Vector3} v - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	scale(v) {
		const te = this.elements;
		const x = v.x, y = v.y, z = v.z;
		te[0] *= x;
		te[4] *= y;
		te[8] *= z;
		te[1] *= x;
		te[5] *= y;
		te[9] *= z;
		te[2] *= x;
		te[6] *= y;
		te[10] *= z;
		te[3] *= x;
		te[7] *= y;
		te[11] *= z;
		return this;
	}
	/**
	* Gets the maximum scale value of the three axes.
	*
	* @return {number} The maximum scale.
	*/
	getMaxScaleOnAxis() {
		const te = this.elements;
		const scaleXSq = te[0] * te[0] + te[1] * te[1] + te[2] * te[2];
		const scaleYSq = te[4] * te[4] + te[5] * te[5] + te[6] * te[6];
		const scaleZSq = te[8] * te[8] + te[9] * te[9] + te[10] * te[10];
		return Math.sqrt(Math.max(scaleXSq, scaleYSq, scaleZSq));
	}
	/**
	* Sets this matrix as a translation transform from the given vector.
	*
	* @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
	* @param {number} y - The amount to translate in the Y axis.
	* @param {number} z - The amount to translate in the z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeTranslation(x, y, z) {
		if (x.isVector3) this.set(1, 0, 0, x.x, 0, 1, 0, x.y, 0, 0, 1, x.z, 0, 0, 0, 1);
		else this.set(1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the X axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationX(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the Y axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationY(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the Z axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationZ(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the given axis by
	* the given angle.
	*
	* @param {Vector3} axis - The normalized rotation axis.
	* @param {number} angle - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationAxis(axis, angle) {
		const c = Math.cos(angle);
		const s = Math.sin(angle);
		const t = 1 - c;
		const x = axis.x, y = axis.y, z = axis.z;
		const tx = t * x, ty = t * y;
		this.set(tx * x + c, tx * y - s * z, tx * z + s * y, 0, tx * y + s * z, ty * y + c, ty * z - s * x, 0, tx * z - s * y, ty * z + s * x, t * z * z + c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a scale transformation.
	*
	* @param {number} x - The amount to scale in the X axis.
	* @param {number} y - The amount to scale in the Y axis.
	* @param {number} z - The amount to scale in the Z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeScale(x, y, z) {
		this.set(x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a shear transformation.
	*
	* @param {number} xy - The amount to shear X by Y.
	* @param {number} xz - The amount to shear X by Z.
	* @param {number} yx - The amount to shear Y by X.
	* @param {number} yz - The amount to shear Y by Z.
	* @param {number} zx - The amount to shear Z by X.
	* @param {number} zy - The amount to shear Z by Y.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeShear(xy, xz, yx, yz, zx, zy) {
		this.set(1, yx, zx, 0, xy, 1, zy, 0, xz, yz, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix to the transformation composed of the given position,
	* rotation (Quaternion) and scale.
	*
	* @param {Vector3} position - The position vector.
	* @param {Quaternion} quaternion - The rotation as a Quaternion.
	* @param {Vector3} scale - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	compose(position, quaternion, scale) {
		const te = this.elements;
		const x = quaternion._x, y = quaternion._y, z = quaternion._z, w = quaternion._w;
		const x2 = x + x, y2 = y + y, z2 = z + z;
		const xx = x * x2, xy = x * y2, xz = x * z2;
		const yy = y * y2, yz = y * z2, zz = z * z2;
		const wx = w * x2, wy = w * y2, wz = w * z2;
		const sx = scale.x, sy = scale.y, sz = scale.z;
		te[0] = (1 - (yy + zz)) * sx;
		te[1] = (xy + wz) * sx;
		te[2] = (xz - wy) * sx;
		te[3] = 0;
		te[4] = (xy - wz) * sy;
		te[5] = (1 - (xx + zz)) * sy;
		te[6] = (yz + wx) * sy;
		te[7] = 0;
		te[8] = (xz + wy) * sz;
		te[9] = (yz - wx) * sz;
		te[10] = (1 - (xx + yy)) * sz;
		te[11] = 0;
		te[12] = position.x;
		te[13] = position.y;
		te[14] = position.z;
		te[15] = 1;
		return this;
	}
	/**
	* Decomposes this matrix into its position, rotation and scale components
	* and provides the result in the given objects.
	*
	* Note: Not all matrices are decomposable in this way. For example, if an
	* object has a non-uniformly scaled parent, then the object's world matrix
	* may not be decomposable, and this method may not be appropriate.
	*
	* @param {Vector3} position - The position vector.
	* @param {Quaternion} quaternion - The rotation as a Quaternion.
	* @param {Vector3} scale - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	decompose(position, quaternion, scale) {
		const te = this.elements;
		position.x = te[12];
		position.y = te[13];
		position.z = te[14];
		const det = this.determinantAffine();
		if (det === 0) {
			scale.set(1, 1, 1);
			quaternion.identity();
			return this;
		}
		let sx = _v1$7.set(te[0], te[1], te[2]).length();
		const sy = _v1$7.set(te[4], te[5], te[6]).length();
		const sz = _v1$7.set(te[8], te[9], te[10]).length();
		if (det < 0) sx = -sx;
		_m1$2.copy(this);
		const invSX = 1 / sx;
		const invSY = 1 / sy;
		const invSZ = 1 / sz;
		_m1$2.elements[0] *= invSX;
		_m1$2.elements[1] *= invSX;
		_m1$2.elements[2] *= invSX;
		_m1$2.elements[4] *= invSY;
		_m1$2.elements[5] *= invSY;
		_m1$2.elements[6] *= invSY;
		_m1$2.elements[8] *= invSZ;
		_m1$2.elements[9] *= invSZ;
		_m1$2.elements[10] *= invSZ;
		quaternion.setFromRotationMatrix(_m1$2);
		scale.x = sx;
		scale.y = sy;
		scale.z = sz;
		return this;
	}
	/**
	* Creates a perspective projection matrix. This is used internally by
	* {@link PerspectiveCamera#updateProjectionMatrix}.
	
	* @param {number} left - Left boundary of the viewing frustum at the near plane.
	* @param {number} right - Right boundary of the viewing frustum at the near plane.
	* @param {number} top - Top boundary of the viewing frustum at the near plane.
	* @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
	* @param {number} near - The distance from the camera to the near plane.
	* @param {number} far - The distance from the camera to the far plane.
	* @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
	* @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
	* @return {Matrix4} A reference to this matrix.
	*/
	makePerspective(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
		const te = this.elements;
		const x = 2 * near / (right - left);
		const y = 2 * near / (top - bottom);
		const a = (right + left) / (right - left);
		const b = (top + bottom) / (top - bottom);
		let c, d;
		if (reversedDepth) {
			c = near / (far - near);
			d = far * near / (far - near);
		} else if (coordinateSystem === 2e3) {
			c = -(far + near) / (far - near);
			d = -2 * far * near / (far - near);
		} else if (coordinateSystem === 2001) {
			c = -far / (far - near);
			d = -far * near / (far - near);
		} else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + coordinateSystem);
		te[0] = x;
		te[4] = 0;
		te[8] = a;
		te[12] = 0;
		te[1] = 0;
		te[5] = y;
		te[9] = b;
		te[13] = 0;
		te[2] = 0;
		te[6] = 0;
		te[10] = c;
		te[14] = d;
		te[3] = 0;
		te[7] = 0;
		te[11] = -1;
		te[15] = 0;
		return this;
	}
	/**
	* Creates a orthographic projection matrix. This is used internally by
	* {@link OrthographicCamera#updateProjectionMatrix}.
	
	* @param {number} left - Left boundary of the viewing frustum at the near plane.
	* @param {number} right - Right boundary of the viewing frustum at the near plane.
	* @param {number} top - Top boundary of the viewing frustum at the near plane.
	* @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
	* @param {number} near - The distance from the camera to the near plane.
	* @param {number} far - The distance from the camera to the far plane.
	* @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
	* @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeOrthographic(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
		const te = this.elements;
		const x = 2 / (right - left);
		const y = 2 / (top - bottom);
		const a = -(right + left) / (right - left);
		const b = -(top + bottom) / (top - bottom);
		let c, d;
		if (reversedDepth) {
			c = 1 / (far - near);
			d = far / (far - near);
		} else if (coordinateSystem === 2e3) {
			c = -2 / (far - near);
			d = -(far + near) / (far - near);
		} else if (coordinateSystem === 2001) {
			c = -1 / (far - near);
			d = -near / (far - near);
		} else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + coordinateSystem);
		te[0] = x;
		te[4] = 0;
		te[8] = 0;
		te[12] = a;
		te[1] = 0;
		te[5] = y;
		te[9] = 0;
		te[13] = b;
		te[2] = 0;
		te[6] = 0;
		te[10] = c;
		te[14] = d;
		te[3] = 0;
		te[7] = 0;
		te[11] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Returns `true` if this matrix is equal with the given one.
	*
	* @param {Matrix4} matrix - The matrix to test for equality.
	* @return {boolean} Whether this matrix is equal with the given one.
	*/
	equals(matrix) {
		const te = this.elements;
		const me = matrix.elements;
		for (let i = 0; i < 16; i++) if (te[i] !== me[i]) return false;
		return true;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix4} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 16; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Writes the elements of this matrix to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The matrix elements in column-major order.
	*/
	toArray(array = [], offset = 0) {
		const te = this.elements;
		array[offset] = te[0];
		array[offset + 1] = te[1];
		array[offset + 2] = te[2];
		array[offset + 3] = te[3];
		array[offset + 4] = te[4];
		array[offset + 5] = te[5];
		array[offset + 6] = te[6];
		array[offset + 7] = te[7];
		array[offset + 8] = te[8];
		array[offset + 9] = te[9];
		array[offset + 10] = te[10];
		array[offset + 11] = te[11];
		array[offset + 12] = te[12];
		array[offset + 13] = te[13];
		array[offset + 14] = te[14];
		array[offset + 15] = te[15];
		return array;
	}
};
const _v1$7 = /*@__PURE__*/ new Vector3();
const _m1$2 = /*@__PURE__*/ new Matrix4();
const _zero = /*@__PURE__*/ new Vector3(0, 0, 0);
const _one = /*@__PURE__*/ new Vector3(1, 1, 1);
const _x = /*@__PURE__*/ new Vector3();
const _y = /*@__PURE__*/ new Vector3();
const _z = /*@__PURE__*/ new Vector3();
const _matrix$2 = /*@__PURE__*/ new Matrix4();
const _quaternion$4 = /*@__PURE__*/ new Quaternion();
/**
* A class representing Euler angles.
*
* Euler angles describe a rotational transformation by rotating an object on
* its various axes in specified amounts per axis, and a specified axis
* order.
*
* Iterating through an instance will yield its components (x, y, z,
* order) in the corresponding order.
*
* ```js
* const a = new THREE.Euler( 0, 1, 1.57, 'XYZ' );
* const b = new THREE.Vector3( 1, 0, 1 );
* b.applyEuler(a);
* ```
*/
var Euler = class Euler {
	/**
	* Constructs a new euler instance.
	*
	* @param {number} [x=0] - The angle of the x axis in radians.
	* @param {number} [y=0] - The angle of the y axis in radians.
	* @param {number} [z=0] - The angle of the z axis in radians.
	* @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
	*/
	constructor(x = 0, y = 0, z = 0, order = Euler.DEFAULT_ORDER) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isEuler = true;
		this._x = x;
		this._y = y;
		this._z = z;
		this._order = order;
	}
	/**
	* The angle of the x axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get x() {
		return this._x;
	}
	set x(value) {
		this._x = value;
		this._onChangeCallback();
	}
	/**
	* The angle of the y axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get y() {
		return this._y;
	}
	set y(value) {
		this._y = value;
		this._onChangeCallback();
	}
	/**
	* The angle of the z axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get z() {
		return this._z;
	}
	set z(value) {
		this._z = value;
		this._onChangeCallback();
	}
	/**
	* A string representing the order that the rotations are applied.
	*
	* three.js uses intrinsic rotations, meaning each rotation is performed around
	* the local axes of the already rotated object. For `'XYZ'`, the object is rotated
	* around its local X axis first, then its local Y axis and finally its local Z axis,
	* which equals the rotation matrix `Rx * Ry * Rz`.
	*
	* @type {string}
	* @default 'XYZ'
	*/
	get order() {
		return this._order;
	}
	set order(value) {
		this._order = value;
		this._onChangeCallback();
	}
	/**
	* Sets the Euler components.
	*
	* @param {number} x - The angle of the x axis in radians.
	* @param {number} y - The angle of the y axis in radians.
	* @param {number} z - The angle of the z axis in radians.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	set(x, y, z, order = this._order) {
		this._x = x;
		this._y = y;
		this._z = z;
		this._order = order;
		this._onChangeCallback();
		return this;
	}
	/**
	* Returns a new Euler instance with copied values from this instance.
	*
	* @return {Euler} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	/**
	* Copies the values of the given Euler instance to this instance.
	*
	* @param {Euler} euler - The Euler instance to copy.
	* @return {Euler} A reference to this Euler instance.
	*/
	copy(euler) {
		this._x = euler._x;
		this._y = euler._y;
		this._z = euler._z;
		this._order = euler._order;
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets the angles of this Euler instance from a pure rotation matrix.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromRotationMatrix(m, order = this._order, update = true) {
		const te = m.elements;
		const m11 = te[0], m12 = te[4], m13 = te[8];
		const m21 = te[1], m22 = te[5], m23 = te[9];
		const m31 = te[2], m32 = te[6], m33 = te[10];
		switch (order) {
			case "XYZ":
				this._y = Math.asin(clamp(m13, -1, 1));
				if (Math.abs(m13) < .9999999) {
					this._x = Math.atan2(-m23, m33);
					this._z = Math.atan2(-m12, m11);
				} else {
					this._x = Math.atan2(m32, m22);
					this._z = 0;
				}
				break;
			case "YXZ":
				this._x = Math.asin(-clamp(m23, -1, 1));
				if (Math.abs(m23) < .9999999) {
					this._y = Math.atan2(m13, m33);
					this._z = Math.atan2(m21, m22);
				} else {
					this._y = Math.atan2(-m31, m11);
					this._z = 0;
				}
				break;
			case "ZXY":
				this._x = Math.asin(clamp(m32, -1, 1));
				if (Math.abs(m32) < .9999999) {
					this._y = Math.atan2(-m31, m33);
					this._z = Math.atan2(-m12, m22);
				} else {
					this._y = 0;
					this._z = Math.atan2(m21, m11);
				}
				break;
			case "ZYX":
				this._y = Math.asin(-clamp(m31, -1, 1));
				if (Math.abs(m31) < .9999999) {
					this._x = Math.atan2(m32, m33);
					this._z = Math.atan2(m21, m11);
				} else {
					this._x = 0;
					this._z = Math.atan2(-m12, m22);
				}
				break;
			case "YZX":
				this._z = Math.asin(clamp(m21, -1, 1));
				if (Math.abs(m21) < .9999999) {
					this._x = Math.atan2(-m23, m22);
					this._y = Math.atan2(-m31, m11);
				} else {
					this._x = 0;
					this._y = Math.atan2(m13, m33);
				}
				break;
			case "XZY":
				this._z = Math.asin(-clamp(m12, -1, 1));
				if (Math.abs(m12) < .9999999) {
					this._x = Math.atan2(m32, m22);
					this._y = Math.atan2(m13, m11);
				} else {
					this._x = Math.atan2(-m23, m33);
					this._y = 0;
				}
				break;
			default: warn("Euler: .setFromRotationMatrix() encountered an unknown order: " + order);
		}
		this._order = order;
		if (update === true) this._onChangeCallback();
		return this;
	}
	/**
	* Sets the angles of this Euler instance from a normalized quaternion.
	*
	* @param {Quaternion} q - A normalized Quaternion.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromQuaternion(q, order, update) {
		_matrix$2.makeRotationFromQuaternion(q);
		return this.setFromRotationMatrix(_matrix$2, order, update);
	}
	/**
	* Sets the angles of this Euler instance from the given vector.
	*
	* @param {Vector3} v - The vector.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromVector3(v, order = this._order) {
		return this.set(v.x, v.y, v.z, order);
	}
	/**
	* Resets the euler angle with a new order by creating a quaternion from this
	* euler angle and then setting this euler angle with the quaternion and the
	* new order.
	*
	* Warning: This discards revolution information.
	*
	* @param {string} [newOrder] - A string representing the new order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	reorder(newOrder) {
		_quaternion$4.setFromEuler(this);
		return this.setFromQuaternion(_quaternion$4, newOrder);
	}
	/**
	* Returns `true` if this Euler instance is equal with the given one.
	*
	* @param {Euler} euler - The Euler instance to test for equality.
	* @return {boolean} Whether this Euler instance is equal with the given one.
	*/
	equals(euler) {
		return euler._x === this._x && euler._y === this._y && euler._z === this._z && euler._order === this._order;
	}
	/**
	* Sets this Euler instance's components to values from the given array. The first three
	* entries of the array are assign to the x,y and z components. An optional fourth entry
	* defines the Euler order.
	*
	* @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
	* @return {Euler} A reference to this Euler instance.
	*/
	fromArray(array) {
		this._x = array[0];
		this._y = array[1];
		this._z = array[2];
		if (array[3] !== void 0) this._order = array[3];
		this._onChangeCallback();
		return this;
	}
	/**
	* Writes the components of this Euler instance to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number,number,number,string>} The Euler components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this._x;
		array[offset + 1] = this._y;
		array[offset + 2] = this._z;
		array[offset + 3] = this._order;
		return array;
	}
	_onChange(callback) {
		this._onChangeCallback = callback;
		return this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x;
		yield this._y;
		yield this._z;
		yield this._order;
	}
};
/**
* The default Euler angle order.
*
* @static
* @type {string}
* @default 'XYZ'
*/
Euler.DEFAULT_ORDER = "XYZ";
/**
* A layers object assigns an 3D object to 1 or more of 32
* layers numbered `0` to `31` - internally the layers are stored as a
* bit mask, and by default all 3D objects are a member of layer `0`.
*
* This can be used to control visibility - an object must share a layer with
* a camera to be visible when that camera's view is
* rendered.
*
* All classes that inherit from {@link Object3D} have an `layers` property which
* is an instance of this class.
*/
var Layers = class {
	/**
	* Constructs a new layers instance, with membership
	* initially set to layer `0`.
	*/
	constructor() {
		/**
		* A bit mask storing which of the 32 layers this layers object is currently
		* a member of.
		*
		* @type {number}
		*/
		this.mask = 1;
	}
	/**
	* Sets membership to the given layer, and remove membership all other layers.
	*
	* @param {number} layer - The layer to set.
	*/
	set(layer) {
		this.mask = (1 << layer | 0) >>> 0;
	}
	/**
	* Adds membership of the given layer.
	*
	* @param {number} layer - The layer to enable.
	*/
	enable(layer) {
		this.mask |= 1 << layer | 0;
	}
	/**
	* Adds membership to all layers.
	*/
	enableAll() {
		this.mask = -1;
	}
	/**
	* Toggles the membership of the given layer.
	*
	* @param {number} layer - The layer to toggle.
	*/
	toggle(layer) {
		this.mask ^= 1 << layer | 0;
	}
	/**
	* Removes membership of the given layer.
	*
	* @param {number} layer - The layer to enable.
	*/
	disable(layer) {
		this.mask &= ~(1 << layer | 0);
	}
	/**
	* Removes the membership from all layers.
	*/
	disableAll() {
		this.mask = 0;
	}
	/**
	* Returns `true` if this and the given layers object have at least one
	* layer in common.
	*
	* @param {Layers} layers - The layers to test.
	* @return {boolean } Whether this and the given layers object have at least one layer in common or not.
	*/
	test(layers) {
		return (this.mask & layers.mask) !== 0;
	}
	/**
	* Returns `true` if the given layer is enabled.
	*
	* @param {number} layer - The layer to test.
	* @return {boolean } Whether the given layer is enabled or not.
	*/
	isEnabled(layer) {
		return (this.mask & (1 << layer | 0)) !== 0;
	}
};
let _object3DId = 0;
const _v1$6 = /*@__PURE__*/ new Vector3();
const _q1 = /*@__PURE__*/ new Quaternion();
const _m1$1 = /*@__PURE__*/ new Matrix4();
const _target = /*@__PURE__*/ new Vector3();
const _position$4 = /*@__PURE__*/ new Vector3();
const _scale$3 = /*@__PURE__*/ new Vector3();
const _quaternion$3 = /*@__PURE__*/ new Quaternion();
const _xAxis = /*@__PURE__*/ new Vector3(1, 0, 0);
const _yAxis = /*@__PURE__*/ new Vector3(0, 1, 0);
const _zAxis = /*@__PURE__*/ new Vector3(0, 0, 1);
/**
* Fires when the object has been added to its parent object.
*
* Adding 3D objects inside a listener of this event is not supported.
*
* @event Object3D#added
* @type {Object}
*/
const _addedEvent = { type: "added" };
/**
* Fires when the object has been removed from its parent object.
*
* Removing 3D objects inside a listener of this event is not supported.
*
* @event Object3D#removed
* @type {Object}
*/
const _removedEvent = { type: "removed" };
/**
* Fires when a new child object has been added.
*
* Adding 3D objects inside a listener of this event is not supported.
*
* @event Object3D#childadded
* @type {Object}
*/
const _childaddedEvent = {
	type: "childadded",
	child: null
};
/**
* Fires when a child object has been removed.
*
* Removing 3D objects inside a listener of this event is not supported.
*
* @event Object3D#childremoved
* @type {Object}
*/
const _childremovedEvent = {
	type: "childremoved",
	child: null
};
let _defaultMatrixAutoUpdate = true;
let _defaultMatrixWorldAutoUpdate = true;
/**
* This is the base class for most objects in three.js and provides a set of
* properties and methods for manipulating objects in 3D space.
*
* @augments EventDispatcher
*/
var Object3D = class Object3D extends EventDispatcher {
	/**
	* Constructs a new 3D object.
	*/
	constructor() {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isObject3D = true;
		/**
		* The ID of the 3D object.
		*
		* @name Object3D#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _object3DId++ });
		/**
		* The UUID of the 3D object.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The name of the 3D object.
		*
		* @type {string}
		*/
		this.name = "";
		/**
		* The type property is used for detecting the object type
		* in context of serialization/deserialization.
		*
		* @type {string}
		* @readonly
		*/
		this.type = "Object3D";
		/**
		* A reference to the parent object.
		*
		* @type {?Object3D}
		* @default null
		*/
		this.parent = null;
		/**
		* An array holding the child 3D objects of this instance.
		*
		* @type {Array<Object3D>}
		*/
		this.children = [];
		/**
		* Defines the `up` direction of the 3D object which influences
		* the orientation via methods like {@link Object3D#lookAt}.
		*
		* The default values for all 3D objects is defined by `Object3D.DEFAULT_UP`.
		*
		* @type {Vector3}
		*/
		this.up = Object3D.DEFAULT_UP.clone();
		const position = new Vector3();
		const rotation = new Euler();
		const quaternion = new Quaternion();
		const scale = new Vector3(1, 1, 1);
		function onRotationChange() {
			quaternion.setFromEuler(rotation, false);
		}
		function onQuaternionChange() {
			rotation.setFromQuaternion(quaternion, void 0, false);
		}
		rotation._onChange(onRotationChange);
		quaternion._onChange(onQuaternionChange);
		Object.defineProperties(this, {
			/**
			* Represents the object's local position.
			*
			* @name Object3D#position
			* @type {Vector3}
			* @default (0,0,0)
			*/
			position: {
				configurable: true,
				enumerable: true,
				value: position
			},
			/**
			* Represents the object's local rotation as Euler angles, in radians.
			*
			* @name Object3D#rotation
			* @type {Euler}
			* @default (0,0,0)
			*/
			rotation: {
				configurable: true,
				enumerable: true,
				value: rotation
			},
			/**
			* Represents the object's local rotation as Quaternions.
			*
			* @name Object3D#quaternion
			* @type {Quaternion}
			*/
			quaternion: {
				configurable: true,
				enumerable: true,
				value: quaternion
			},
			/**
			* Represents the object's local scale.
			*
			* @name Object3D#scale
			* @type {Vector3}
			* @default (1,1,1)
			*/
			scale: {
				configurable: true,
				enumerable: true,
				value: scale
			},
			/**
			* Represents the object's model-view matrix.
			*
			* @name Object3D#modelViewMatrix
			* @type {Matrix4}
			*/
			modelViewMatrix: { value: new Matrix4() },
			/**
			* Represents the object's normal matrix.
			*
			* @name Object3D#normalMatrix
			* @type {Matrix3}
			*/
			normalMatrix: { value: new Matrix3() }
		});
		/**
		* Represents the object's transformation matrix in local space.
		*
		* @type {Matrix4}
		*/
		this.matrix = new Matrix4();
		/**
		* Represents the object's transformation matrix in world space.
		* If the 3D object has no parent, then it's identical to the local transformation matrix
		*
		* @type {Matrix4}
		*/
		this.matrixWorld = new Matrix4();
		/**
		* When set to `true`, the engine automatically computes the local matrix from position,
		* rotation and scale every frame. If set to `false`, the app is responsible for recomputing
		* the local matrix by calling `updateMatrix()`.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixAutoUpdate = _defaultMatrixAutoUpdate;
		/**
		* When set to `true`, the engine automatically computes the world matrix from the current local
		* matrix and the object's transformation hierarchy. If set to `false`, the app is responsible for
		* recomputing the world matrix by directly updating the `matrixWorld` property.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixWorldAutoUpdate = _defaultMatrixWorldAutoUpdate;
		/**
		* When set to `true`, it calculates the world matrix in that frame and resets this property
		* to `false`.
		*
		* @type {boolean}
		* @default false
		*/
		this.matrixWorldNeedsUpdate = false;
		/**
		* The layer membership of the 3D object. The 3D object is only visible if it has
		* at least one layer in common with the camera in use. This property can also be
		* used to filter out unwanted objects in ray-intersection tests when using {@link Raycaster}.
		*
		* @type {Layers}
		*/
		this.layers = new Layers();
		/**
		* When set to `true`, the 3D object gets rendered.
		*
		* @type {boolean}
		* @default true
		*/
		this.visible = true;
		/**
		* When set to `true`, the 3D object gets rendered into shadow maps.
		*
		* @type {boolean}
		* @default false
		*/
		this.castShadow = false;
		/**
		* When set to `true`, the 3D object is affected by shadows in the scene.
		*
		* @type {boolean}
		* @default false
		*/
		this.receiveShadow = false;
		/**
		* When set to `true`, the 3D object is honored by view frustum culling.
		*
		* @type {boolean}
		* @default true
		*/
		this.frustumCulled = true;
		/**
		* This value allows the default rendering order of scene graph objects to be
		* overridden although opaque and transparent objects remain sorted independently.
		* When this property is set for an instance of {@link Group}, all descendants
		* objects will be sorted and rendered together. Sorting is from lowest to highest
		* render order.
		*
		* @type {number}
		* @default 0
		*/
		this.renderOrder = 0;
		/**
		* An array holding the animation clips of the 3D object.
		*
		* @type {Array<AnimationClip>}
		*/
		this.animations = [];
		/**
		* Custom depth material to be used when rendering to the depth map. Can only be used
		* in context of meshes, lines and points. When shadow-casting with a {@link DirectionalLight} or {@link SpotLight},
		* if you are modifying vertex positions in the vertex shader you must specify a custom depth
		* material for proper shadows.
		*
		* Only relevant in context of {@link WebGLRenderer}.
		*
		* @type {(Material|undefined)}
		* @default undefined
		*/
		this.customDepthMaterial = void 0;
		/**
		* Same as {@link Object3D#customDepthMaterial}, but used with {@link PointLight}.
		*
		* Only relevant in context of {@link WebGLRenderer}.
		*
		* @type {(Material|undefined)}
		* @default undefined
		*/
		this.customDistanceMaterial = void 0;
		/**
		* Whether the 3D object is supposed to be static or not. If set to `true`, it means
		* the 3D object is not going to be changed after the first render. This includes
		* world transform, geometry, and material settings. A static 3D object can be processed
		* by the renderer slightly faster since certain state checks can be bypassed.
		*
		* The flag is not implicitly applied to children.
		*
		* Only relevant in context of {@link WebGPURenderer}.
		*
		* @type {boolean}
		* @default false
		*/
		this.static = false;
		/**
		* An object that can be used to store custom data about the 3D object. It
		* should not hold references to functions as these will not be cloned.
		*
		* @type {Object}
		*/
		this.userData = {};
		/**
		* The pivot point for rotation and scale transformations.
		* When set, rotation and scale are applied around this point
		* instead of the object's origin.
		*
		* @type {?Vector3}
		* @default null
		*/
		this.pivot = null;
	}
	/**
	* A callback that is executed immediately before a 3D object is rendered to a shadow map.
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} object - The 3D object.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {Camera} shadowCamera - The shadow camera.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} depthMaterial - The depth material.
	* @param {Object} group - The geometry group data.
	*/
	onBeforeShadow() {}
	/**
	* A callback that is executed immediately after a 3D object is rendered to a shadow map.
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} object - The 3D object.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {Camera} shadowCamera - The shadow camera.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} depthMaterial - The depth material.
	* @param {Object} group - The geometry group data.
	*/
	onAfterShadow() {}
	/**
	* A callback that is executed immediately before a 3D object is rendered.
	* Only invoked for renderable 3D objects like meshes, lines, points or sprites, and for
	* the scene passed to `render()` (with different arguments).
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} scene - The scene.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} material - The 3D object's material.
	* @param {Object} group - The geometry group data.
	*/
	onBeforeRender() {}
	/**
	* A callback that is executed immediately after a 3D object is rendered.
	* Only invoked for renderable 3D objects like meshes, lines, points or sprites, and for
	* the scene passed to `render()` (with different arguments).
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} scene - The scene.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} material - The 3D object's material.
	* @param {Object} group - The geometry group data.
	*/
	onAfterRender() {}
	/**
	* Applies the given transformation matrix to the object and updates the object's position,
	* rotation and scale.
	*
	* @param {Matrix4} matrix - The transformation matrix.
	*/
	applyMatrix4(matrix) {
		if (this.matrixAutoUpdate) this.updateMatrix();
		this.matrix.premultiply(matrix);
		this.matrix.decompose(this.position, this.quaternion, this.scale);
		if (this.pivot !== null) this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
	}
	/**
	* Applies a rotation represented by given the quaternion to the 3D object.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Object3D} A reference to this instance.
	*/
	applyQuaternion(q) {
		this.quaternion.premultiply(q);
		return this;
	}
	/**
	* Sets the given rotation represented as an axis/angle couple to the 3D object.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	*/
	setRotationFromAxisAngle(axis, angle) {
		this.quaternion.setFromAxisAngle(axis, angle);
	}
	/**
	* Sets the given rotation represented as Euler angles to the 3D object.
	*
	* @param {Euler} euler - The Euler angles.
	*/
	setRotationFromEuler(euler) {
		this.quaternion.setFromEuler(euler, true);
	}
	/**
	* Sets the given rotation represented as rotation matrix to the 3D object.
	*
	* @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
	* a pure rotation matrix (i.e, unscaled).
	*/
	setRotationFromMatrix(m) {
		this.quaternion.setFromRotationMatrix(m);
	}
	/**
	* Sets the given rotation represented as a Quaternion to the 3D object.
	*
	* @param {Quaternion} q - The Quaternion
	*/
	setRotationFromQuaternion(q) {
		this.quaternion.copy(q);
	}
	/**
	* Rotates the 3D object along an axis in local space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateOnAxis(axis, angle) {
		_q1.setFromAxisAngle(axis, angle);
		this.quaternion.multiply(_q1);
		return this;
	}
	/**
	* Rotates the 3D object along an axis in world space. The method assumes the
	* 3D object has no rotated parent; otherwise the axis is interpreted in the
	* parent's space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateOnWorldAxis(axis, angle) {
		_q1.setFromAxisAngle(axis, angle);
		this.quaternion.premultiply(_q1);
		return this;
	}
	/**
	* Rotates the 3D object around its X axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateX(angle) {
		return this.rotateOnAxis(_xAxis, angle);
	}
	/**
	* Rotates the 3D object around its Y axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateY(angle) {
		return this.rotateOnAxis(_yAxis, angle);
	}
	/**
	* Rotates the 3D object around its Z axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateZ(angle) {
		return this.rotateOnAxis(_zAxis, angle);
	}
	/**
	* Translate the 3D object by a distance along the given axis in local space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateOnAxis(axis, distance) {
		_v1$6.copy(axis).applyQuaternion(this.quaternion);
		this.position.add(_v1$6.multiplyScalar(distance));
		return this;
	}
	/**
	* Translate the 3D object by a distance along its X-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateX(distance) {
		return this.translateOnAxis(_xAxis, distance);
	}
	/**
	* Translate the 3D object by a distance along its Y-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateY(distance) {
		return this.translateOnAxis(_yAxis, distance);
	}
	/**
	* Translate the 3D object by a distance along its Z-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateZ(distance) {
		return this.translateOnAxis(_zAxis, distance);
	}
	/**
	* Converts the given vector from this 3D object's local space to world space.
	* The vector is interpreted as a position, so the translation is applied as well.
	*
	* @param {Vector3} vector - The vector to convert.
	* @return {Vector3} The converted vector.
	*/
	localToWorld(vector) {
		this.updateWorldMatrix(true, false);
		return vector.applyMatrix4(this.matrixWorld);
	}
	/**
	* Converts the given vector from world space to this 3D object's local space.
	* The vector is interpreted as a position, so the translation is applied as well.
	*
	* @param {Vector3} vector - The vector to convert.
	* @return {Vector3} The converted vector.
	*/
	worldToLocal(vector) {
		this.updateWorldMatrix(true, false);
		return vector.applyMatrix4(_m1$1.copy(this.matrixWorld).invert());
	}
	/**
	* Rotates the object to face a point in world space.
	*
	* This method does not support objects having non-uniformly-scaled parent(s).
	*
	* @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
	* @param {number} [y] - The y coordinate in world space.
	* @param {number} [z] - The z coordinate in world space.
	*/
	lookAt(x, y, z) {
		if (x.isVector3) _target.copy(x);
		else _target.set(x, y, z);
		const parent = this.parent;
		this.updateWorldMatrix(true, false);
		_position$4.setFromMatrixPosition(this.matrixWorld);
		if (this.isCamera || this.isLight) _m1$1.lookAt(_position$4, _target, this.up);
		else _m1$1.lookAt(_target, _position$4, this.up);
		this.quaternion.setFromRotationMatrix(_m1$1);
		if (parent) {
			_m1$1.extractRotation(parent.matrixWorld);
			_q1.setFromRotationMatrix(_m1$1);
			this.quaternion.premultiply(_q1.invert());
		}
	}
	/**
	* Adds the given 3D object as a child to this 3D object. An arbitrary number of
	* objects may be added. Any current parent on an object passed in here will be
	* removed, since an object can have at most one parent.
	*
	* @fires Object3D#added
	* @fires Object3D#childadded
	* @param {Object3D} object - The 3D object to add.
	* @return {Object3D} A reference to this instance.
	*/
	add(object) {
		if (arguments.length > 1) {
			for (let i = 0; i < arguments.length; i++) this.add(arguments[i]);
			return this;
		}
		if (object === this) {
			error("Object3D.add: object can't be added as a child of itself.", object);
			return this;
		}
		if (object && object.isObject3D) {
			object.removeFromParent();
			object.parent = this;
			this.children.push(object);
			object.dispatchEvent(_addedEvent);
			_childaddedEvent.child = object;
			this.dispatchEvent(_childaddedEvent);
			_childaddedEvent.child = null;
		} else error("Object3D.add: object not an instance of THREE.Object3D.", object);
		return this;
	}
	/**
	* Removes the given 3D object as child from this 3D object.
	* An arbitrary number of objects may be removed.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @param {Object3D} object - The 3D object to remove.
	* @return {Object3D} A reference to this instance.
	*/
	remove(object) {
		if (arguments.length > 1) {
			for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
			return this;
		}
		const index = this.children.indexOf(object);
		if (index !== -1) {
			object.parent = null;
			this.children.splice(index, 1);
			object.dispatchEvent(_removedEvent);
			_childremovedEvent.child = object;
			this.dispatchEvent(_childremovedEvent);
			_childremovedEvent.child = null;
		}
		return this;
	}
	/**
	* Removes this 3D object from its current parent.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @return {Object3D} A reference to this instance.
	*/
	removeFromParent() {
		const parent = this.parent;
		if (parent !== null) parent.remove(this);
		return this;
	}
	/**
	* Removes all child objects.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @return {Object3D} A reference to this instance.
	*/
	clear() {
		return this.remove(...this.children);
	}
	/**
	* Adds the given 3D object as a child of this 3D object, while maintaining the object's world
	* transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
	*
	* @fires Object3D#added
	* @fires Object3D#childadded
	* @param {Object3D} object - The 3D object to attach.
	* @return {Object3D} A reference to this instance.
	*/
	attach(object) {
		this.updateWorldMatrix(true, false);
		_m1$1.copy(this.matrixWorld).invert();
		if (object.parent !== null) {
			object.parent.updateWorldMatrix(true, false);
			_m1$1.multiply(object.parent.matrixWorld);
		}
		object.applyMatrix4(_m1$1);
		object.removeFromParent();
		object.parent = this;
		this.children.push(object);
		object.updateWorldMatrix(false, true);
		object.dispatchEvent(_addedEvent);
		_childaddedEvent.child = object;
		this.dispatchEvent(_childaddedEvent);
		_childaddedEvent.child = null;
		return this;
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching ID.
	*
	* @param {number} id - The id.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectById(id) {
		return this.getObjectByProperty("id", id);
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching name.
	*
	* @param {string} name - The name.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectByName(name) {
		return this.getObjectByProperty("name", name);
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching property value.
	*
	* @param {string} name - The name of the property.
	* @param {any} value - The value.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectByProperty(name, value) {
		if (this[name] === value) return this;
		for (let i = 0, l = this.children.length; i < l; i++) {
			const object = this.children[i].getObjectByProperty(name, value);
			if (object !== void 0) return object;
		}
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns all 3D objects with a matching property value.
	*
	* @param {string} name - The name of the property.
	* @param {any} value - The value.
	* @param {Array<Object3D>} [result=[]] - The method stores the result in this array.
	* @return {Array<Object3D>} The found 3D objects.
	*/
	getObjectsByProperty(name, value, result = []) {
		if (this[name] === value) result.push(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].getObjectsByProperty(name, value, result);
		return result;
	}
	/**
	* Returns a vector representing the position of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's position in world space.
	*/
	getWorldPosition(target) {
		this.updateWorldMatrix(true, false);
		return target.setFromMatrixPosition(this.matrixWorld);
	}
	/**
	* Returns a Quaternion representing the rotation of the 3D object in world space.
	*
	* @param {Quaternion} target - The target Quaternion the result is stored to.
	* @return {Quaternion} The 3D object's rotation in world space.
	*/
	getWorldQuaternion(target) {
		this.updateWorldMatrix(true, false);
		this.matrixWorld.decompose(_position$4, target, _scale$3);
		return target;
	}
	/**
	* Returns a vector representing the scale of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's scale in world space.
	*/
	getWorldScale(target) {
		this.updateWorldMatrix(true, false);
		this.matrixWorld.decompose(_position$4, _quaternion$3, target);
		return target;
	}
	/**
	* Returns a vector representing the ("look") direction of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's direction in world space.
	*/
	getWorldDirection(target) {
		this.updateWorldMatrix(true, false);
		const e = this.matrixWorld.elements;
		return target.set(e[8], e[9], e[10]).normalize();
	}
	/**
	* Abstract method to get intersections between a casted ray and this
	* 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
	* implement this method in order to use raycasting.
	*
	* @abstract
	* @param {Raycaster} raycaster - The raycaster.
	* @param {Array<Object>} intersects - An array holding the result of the method.
	*/
	raycast() {}
	/**
	* Returns `true` if this 3D object intersects the given frustum. Renderable 3D objects
	* such as {@link Mesh}, {@link Line} or {@link Points} override this method in order
	* to use frustum culling. The default implementation always returns `true`.
	*
	* @param {Frustum|FrustumArray} frustum - The frustum to test.
	* @return {boolean} Whether this 3D object intersects the given frustum or not.
	*/
	intersectsFrustum() {
		return true;
	}
	/**
	* Executes the callback on this 3D object and all descendants.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverse(callback) {
		callback(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].traverse(callback);
	}
	/**
	* Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
	* Descendants of invisible 3D objects are not traversed.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverseVisible(callback) {
		if (this.visible === false) return;
		callback(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].traverseVisible(callback);
	}
	/**
	* Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverseAncestors(callback) {
		const parent = this.parent;
		if (parent !== null) {
			callback(parent);
			parent.traverseAncestors(callback);
		}
	}
	/**
	* Updates the transformation matrix in local space by computing it from the current
	* position, rotation and scale values.
	*/
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale);
		const pivot = this.pivot;
		if (pivot !== null) {
			const px = pivot.x, py = pivot.y, pz = pivot.z;
			const te = this.matrix.elements;
			te[12] += px - te[0] * px - te[4] * py - te[8] * pz;
			te[13] += py - te[1] * px - te[5] * py - te[9] * pz;
			te[14] += pz - te[2] * px - te[6] * py - te[10] * pz;
		}
		this.matrixWorldNeedsUpdate = true;
	}
	/**
	* Updates the transformation matrix in world space of this 3D objects and its descendants.
	*
	* To ensure correct results, this method also recomputes the 3D object's transformation matrix in
	* local space. The computation of the local and world matrix can be controlled with the
	* {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
	* `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
	*
	* @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
	* when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
	*/
	updateMatrixWorld(force) {
		if (this.matrixAutoUpdate) this.updateMatrix();
		if (this.matrixWorldNeedsUpdate || force) {
			if (this.matrixWorldAutoUpdate === true) {
				if (this.parent === null) this.matrixWorld.copy(this.matrix);
				else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
			}
			this.matrixWorldNeedsUpdate = false;
			force = true;
		}
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].updateMatrixWorld(force);
	}
	/**
	* An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
	* update of ancestor and descendant nodes.
	*
	* @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
	* @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
	* @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
	* when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
	* @return {boolean} Whether the world matrix has changed or not.
	*/
	updateWorldMatrix(updateParents, updateChildren, force = false) {
		const parent = this.parent;
		if (updateParents === true && parent !== null) {
			if (parent.updateWorldMatrix(true, false) === true) force = true;
		}
		if (this.matrixAutoUpdate) this.updateMatrix();
		if (this.matrixWorldNeedsUpdate || force) {
			if (this.matrixWorldAutoUpdate === true) {
				if (this.parent === null) this.matrixWorld.copy(this.matrix);
				else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
			}
			this.matrixWorldNeedsUpdate = false;
			force = true;
		}
		if (updateChildren === true) {
			const children = this.children;
			for (let i = 0, l = children.length; i < l; i++) children[i].updateWorldMatrix(false, true, force);
		}
		return force;
	}
	/**
	* Serializes the 3D object into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized 3D object.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		const output = {};
		if (isRootObject) {
			meta = {
				geometries: {},
				materials: {},
				textures: {},
				images: {},
				shapes: {},
				skeletons: {},
				animations: {},
				nodes: {}
			};
			output.metadata = {
				version: 4.7,
				type: "Object",
				generator: "Object3D.toJSON"
			};
		}
		const object = {};
		object.uuid = this.uuid;
		object.type = this.type;
		object.name = this.name;
		object.castShadow = this.castShadow;
		object.receiveShadow = this.receiveShadow;
		object.visible = this.visible;
		object.frustumCulled = this.frustumCulled;
		object.renderOrder = this.renderOrder;
		object.static = this.static;
		object.matrixAutoUpdate = this.matrixAutoUpdate;
		object.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate;
		if (Object.keys(this.userData).length > 0) object.userData = this.userData;
		object.layers = this.layers.mask;
		object.matrix = this.matrix.toArray();
		object.up = this.up.toArray();
		if (this.pivot !== null) object.pivot = this.pivot.toArray();
		if (this.morphTargetDictionary !== void 0) object.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary);
		if (this.morphTargetInfluences !== void 0) object.morphTargetInfluences = this.morphTargetInfluences.slice();
		if (this.isMesh) object.count = this.count;
		if (this.isInstancedMesh) {
			object.type = "InstancedMesh";
			object.instanceMatrix = this.instanceMatrix.toJSON();
			if (this.instanceColor !== null) object.instanceColor = this.instanceColor.toJSON();
			if (this.morphTexture !== null) object.morphTexture = this.morphTexture.toJSON(meta);
		}
		if (this.isBatchedMesh) {
			object.type = "BatchedMesh";
			object.perObjectFrustumCulled = this.perObjectFrustumCulled;
			object.sortObjects = this.sortObjects;
			object.drawRanges = this._drawRanges;
			object.reservedRanges = this._reservedRanges;
			object.geometryInfo = this._geometryInfo.map((info) => ({
				...info,
				boundingBox: info.boundingBox ? info.boundingBox.toJSON() : void 0,
				boundingSphere: info.boundingSphere ? info.boundingSphere.toJSON() : void 0
			}));
			object.instanceInfo = this._instanceInfo.map((info) => ({ ...info }));
			object.availableInstanceIds = this._availableInstanceIds.slice();
			object.availableGeometryIds = this._availableGeometryIds.slice();
			object.nextIndexStart = this._nextIndexStart;
			object.nextVertexStart = this._nextVertexStart;
			object.geometryCount = this._geometryCount;
			object.maxInstanceCount = this._maxInstanceCount;
			object.maxVertexCount = this._maxVertexCount;
			object.maxIndexCount = this._maxIndexCount;
			object.geometryInitialized = this._geometryInitialized;
			object.matricesTexture = this._matricesTexture.toJSON(meta);
			object.indirectTexture = this._indirectTexture.toJSON(meta);
			if (this._colorsTexture !== null) object.colorsTexture = this._colorsTexture.toJSON(meta);
			if (this.boundingSphere !== null) object.boundingSphere = this.boundingSphere.toJSON();
			if (this.boundingBox !== null) object.boundingBox = this.boundingBox.toJSON();
		}
		function serialize(library, element) {
			if (library[element.uuid] === void 0) library[element.uuid] = element.toJSON(meta);
			return element.uuid;
		}
		if (this.isScene) {
			if (this.background) {
				if (this.background.isColor) object.background = this.background.toJSON();
				else if (this.background.isTexture) object.background = this.background.toJSON(meta).uuid;
			}
			if (this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true) object.environment = this.environment.toJSON(meta).uuid;
		} else if (this.isMesh || this.isLine || this.isPoints) {
			object.geometry = serialize(meta.geometries, this.geometry);
			const parameters = this.geometry.parameters;
			if (parameters !== void 0 && parameters.shapes !== void 0) {
				const shapes = parameters.shapes;
				if (Array.isArray(shapes)) for (let i = 0, l = shapes.length; i < l; i++) {
					const shape = shapes[i];
					serialize(meta.shapes, shape);
				}
				else serialize(meta.shapes, shapes);
			}
		}
		if (this.isSkinnedMesh) {
			object.bindMode = this.bindMode;
			object.bindMatrix = this.bindMatrix.toArray();
			if (this.skeleton !== void 0) {
				serialize(meta.skeletons, this.skeleton);
				object.skeleton = this.skeleton.uuid;
			}
		}
		if (this.material !== void 0) {
			if (Array.isArray(this.material)) {
				const uuids = [];
				for (let i = 0, l = this.material.length; i < l; i++) uuids.push(serialize(meta.materials, this.material[i]));
				object.material = uuids;
			} else object.material = serialize(meta.materials, this.material);
		}
		if (this.children.length > 0) {
			object.children = [];
			for (let i = 0; i < this.children.length; i++) object.children.push(this.children[i].toJSON(meta).object);
		}
		if (this.animations.length > 0) {
			object.animations = [];
			for (let i = 0; i < this.animations.length; i++) {
				const animation = this.animations[i];
				object.animations.push(serialize(meta.animations, animation));
			}
		}
		if (isRootObject) {
			const geometries = extractFromCache(meta.geometries);
			const materials = extractFromCache(meta.materials);
			const textures = extractFromCache(meta.textures);
			const images = extractFromCache(meta.images);
			const shapes = extractFromCache(meta.shapes);
			const skeletons = extractFromCache(meta.skeletons);
			const animations = extractFromCache(meta.animations);
			const nodes = extractFromCache(meta.nodes);
			if (geometries.length > 0) output.geometries = geometries;
			if (materials.length > 0) output.materials = materials;
			if (textures.length > 0) output.textures = textures;
			if (images.length > 0) output.images = images;
			if (shapes.length > 0) output.shapes = shapes;
			if (skeletons.length > 0) output.skeletons = skeletons;
			if (animations.length > 0) output.animations = animations;
			if (nodes.length > 0) output.nodes = nodes;
		}
		output.object = object;
		return output;
		function extractFromCache(cache) {
			const values = [];
			for (const key in cache) {
				const data = cache[key];
				delete data.metadata;
				values.push(data);
			}
			return values;
		}
	}
	/**
	* Returns a new 3D object with copied values from this instance.
	*
	* @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
	* @return {Object3D} A clone of this instance.
	*/
	clone(recursive) {
		return new this.constructor().copy(this, recursive);
	}
	/**
	* Copies the values of the given 3D object to this instance.
	*
	* @param {Object3D} source - The 3D object to copy.
	* @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
	* @return {Object3D} A reference to this instance.
	*/
	copy(source, recursive = true) {
		this.name = source.name;
		this.up.copy(source.up);
		this.position.copy(source.position);
		this.rotation.order = source.rotation.order;
		this.quaternion.copy(source.quaternion);
		this.scale.copy(source.scale);
		this.pivot = source.pivot !== null ? source.pivot.clone() : null;
		this.matrix.copy(source.matrix);
		this.matrixWorld.copy(source.matrixWorld);
		this.matrixAutoUpdate = source.matrixAutoUpdate;
		this.matrixWorldAutoUpdate = source.matrixWorldAutoUpdate;
		this.matrixWorldNeedsUpdate = source.matrixWorldNeedsUpdate;
		this.layers.mask = source.layers.mask;
		this.visible = source.visible;
		this.castShadow = source.castShadow;
		this.receiveShadow = source.receiveShadow;
		this.frustumCulled = source.frustumCulled;
		this.renderOrder = source.renderOrder;
		this.static = source.static;
		this.animations = source.animations.slice();
		this.userData = JSON.parse(JSON.stringify(source.userData));
		if (recursive === true) for (let i = 0; i < source.children.length; i++) {
			const child = source.children[i];
			this.add(child.clone());
		}
		return this;
	}
	/**
	* Frees the GPU-related resources allocated by this instance. Call this
	* method whenever this instance is no longer used in your app.
	*
	* Geometries, materials and textures are potentially shared with other
	* 3D objects and must be disposed of separately.
	*
	* @fires Object3D#dispose
	*/
	dispose() {
		/**
		* Fires when the 3D object has been disposed of.
		*
		* @event Object3D#dispose
		* @type {Object}
		*/
		this.dispatchEvent({ type: "dispose" });
	}
	/**
	* The default setting for {@link Object3D#matrixAutoUpdate} for
	* newly created 3D objects.
	*
	* @static
	* @type {boolean}
	* @default true
	* @deprecated since r188. Set {@link Object3D#matrixAutoUpdate} per object instead.
	*/
	static get DEFAULT_MATRIX_AUTO_UPDATE() {
		warnOnce("Object3D: \"DEFAULT_MATRIX_AUTO_UPDATE\" has been deprecated. Set \"matrixAutoUpdate\" per object instead.");
		return _defaultMatrixAutoUpdate;
	}
	static set DEFAULT_MATRIX_AUTO_UPDATE(value) {
		warnOnce("Object3D: \"DEFAULT_MATRIX_AUTO_UPDATE\" has been deprecated. Set \"matrixAutoUpdate\" per object instead.");
		_defaultMatrixAutoUpdate = value;
	}
	/**
	* The default setting for {@link Object3D#matrixWorldAutoUpdate} for
	* newly created 3D objects.
	*
	* @static
	* @type {boolean}
	* @default true
	* @deprecated since r188. Set {@link Object3D#matrixWorldAutoUpdate} per object instead.
	*/
	static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
		warnOnce("Object3D: \"DEFAULT_MATRIX_WORLD_AUTO_UPDATE\" has been deprecated. Set \"matrixWorldAutoUpdate\" per object instead.");
		return _defaultMatrixWorldAutoUpdate;
	}
	static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(value) {
		warnOnce("Object3D: \"DEFAULT_MATRIX_WORLD_AUTO_UPDATE\" has been deprecated. Set \"matrixWorldAutoUpdate\" per object instead.");
		_defaultMatrixWorldAutoUpdate = value;
	}
};
/**
* The default up direction for objects, also used as the default
* position for {@link DirectionalLight} and {@link HemisphereLight}.
*
* @static
* @type {Vector3}
* @default (0,1,0)
*/
Object3D.DEFAULT_UP = /*@__PURE__*/ new Vector3(0, 1, 0);
const _colorKeywords = {
	"aliceblue": 0xf0f8ff,
	"antiquewhite": 0xfaebd7,
	"aqua": 65535,
	"aquamarine": 8388564,
	"azure": 0xf0ffff,
	"beige": 0xf5f5dc,
	"bisque": 0xffe4c4,
	"black": 0,
	"blanchedalmond": 0xffebcd,
	"blue": 255,
	"blueviolet": 9055202,
	"brown": 0xa52a2a,
	"burlywood": 0xdeb887,
	"cadetblue": 6266528,
	"chartreuse": 8388352,
	"chocolate": 0xd2691e,
	"coral": 0xff7f50,
	"cornflowerblue": 6591981,
	"cornsilk": 0xfff8dc,
	"crimson": 0xdc143c,
	"cyan": 65535,
	"darkblue": 139,
	"darkcyan": 35723,
	"darkgoldenrod": 0xb8860b,
	"darkgray": 0xa9a9a9,
	"darkgreen": 25600,
	"darkgrey": 0xa9a9a9,
	"darkkhaki": 0xbdb76b,
	"darkmagenta": 9109643,
	"darkolivegreen": 5597999,
	"darkorange": 0xff8c00,
	"darkorchid": 0x9932cc,
	"darkred": 9109504,
	"darksalmon": 0xe9967a,
	"darkseagreen": 9419919,
	"darkslateblue": 4734347,
	"darkslategray": 3100495,
	"darkslategrey": 3100495,
	"darkturquoise": 52945,
	"darkviolet": 9699539,
	"deeppink": 0xff1493,
	"deepskyblue": 49151,
	"dimgray": 6908265,
	"dimgrey": 6908265,
	"dodgerblue": 2003199,
	"firebrick": 0xb22222,
	"floralwhite": 0xfffaf0,
	"forestgreen": 2263842,
	"fuchsia": 0xff00ff,
	"gainsboro": 0xdcdcdc,
	"ghostwhite": 0xf8f8ff,
	"gold": 0xffd700,
	"goldenrod": 0xdaa520,
	"gray": 8421504,
	"green": 32768,
	"greenyellow": 0xadff2f,
	"grey": 8421504,
	"honeydew": 0xf0fff0,
	"hotpink": 0xff69b4,
	"indianred": 0xcd5c5c,
	"indigo": 4915330,
	"ivory": 0xfffff0,
	"khaki": 0xf0e68c,
	"lavender": 0xe6e6fa,
	"lavenderblush": 0xfff0f5,
	"lawngreen": 8190976,
	"lemonchiffon": 0xfffacd,
	"lightblue": 0xadd8e6,
	"lightcoral": 0xf08080,
	"lightcyan": 0xe0ffff,
	"lightgoldenrodyellow": 0xfafad2,
	"lightgray": 0xd3d3d3,
	"lightgreen": 9498256,
	"lightgrey": 0xd3d3d3,
	"lightpink": 0xffb6c1,
	"lightsalmon": 0xffa07a,
	"lightseagreen": 2142890,
	"lightskyblue": 8900346,
	"lightslategray": 7833753,
	"lightslategrey": 7833753,
	"lightsteelblue": 0xb0c4de,
	"lightyellow": 0xffffe0,
	"lime": 65280,
	"limegreen": 3329330,
	"linen": 0xfaf0e6,
	"magenta": 0xff00ff,
	"maroon": 8388608,
	"mediumaquamarine": 6737322,
	"mediumblue": 205,
	"mediumorchid": 0xba55d3,
	"mediumpurple": 9662683,
	"mediumseagreen": 3978097,
	"mediumslateblue": 8087790,
	"mediumspringgreen": 64154,
	"mediumturquoise": 4772300,
	"mediumvioletred": 0xc71585,
	"midnightblue": 1644912,
	"mintcream": 0xf5fffa,
	"mistyrose": 0xffe4e1,
	"moccasin": 0xffe4b5,
	"navajowhite": 0xffdead,
	"navy": 128,
	"oldlace": 0xfdf5e6,
	"olive": 8421376,
	"olivedrab": 7048739,
	"orange": 0xffa500,
	"orangered": 0xff4500,
	"orchid": 0xda70d6,
	"palegoldenrod": 0xeee8aa,
	"palegreen": 0x98fb98,
	"paleturquoise": 0xafeeee,
	"palevioletred": 0xdb7093,
	"papayawhip": 0xffefd5,
	"peachpuff": 0xffdab9,
	"peru": 0xcd853f,
	"pink": 0xffc0cb,
	"plum": 0xdda0dd,
	"powderblue": 0xb0e0e6,
	"purple": 8388736,
	"rebeccapurple": 6697881,
	"red": 0xff0000,
	"rosybrown": 0xbc8f8f,
	"royalblue": 4286945,
	"saddlebrown": 9127187,
	"salmon": 0xfa8072,
	"sandybrown": 0xf4a460,
	"seagreen": 3050327,
	"seashell": 0xfff5ee,
	"sienna": 0xa0522d,
	"silver": 0xc0c0c0,
	"skyblue": 8900331,
	"slateblue": 6970061,
	"slategray": 7372944,
	"slategrey": 7372944,
	"snow": 0xfffafa,
	"springgreen": 65407,
	"steelblue": 4620980,
	"tan": 0xd2b48c,
	"teal": 32896,
	"thistle": 0xd8bfd8,
	"tomato": 0xff6347,
	"turquoise": 4251856,
	"violet": 0xee82ee,
	"wheat": 0xf5deb3,
	"white": 0xffffff,
	"whitesmoke": 0xf5f5f5,
	"yellow": 0xffff00,
	"yellowgreen": 0x9acd32
};
const _hslA = {
	h: 0,
	s: 0,
	l: 0
};
const _hslB = {
	h: 0,
	s: 0,
	l: 0
};
function hue2rgb(p, q, t) {
	if (t < 0) t += 1;
	if (t > 1) t -= 1;
	if (t < 1 / 6) return p + (q - p) * 6 * t;
	if (t < .5) return q;
	if (t < 2 / 3) return p + (q - p) * 6 * (2 / 3 - t);
	return p;
}
/**
* A Color instance is represented by RGB components in the linear <i>working
* color space</i>, which defaults to `LinearSRGBColorSpace`. Inputs
* conventionally using `SRGBColorSpace` (such as hexadecimals and CSS
* strings) are converted to the working color space automatically.
*
* ```js
* // converted automatically from SRGBColorSpace to LinearSRGBColorSpace
* const color = new THREE.Color().setHex( 0x112233 );
* ```
* Source color spaces may be specified explicitly, to ensure correct conversions.
* ```js
* // assumed already LinearSRGBColorSpace; no conversion
* const color = new THREE.Color().setRGB( 0.5, 0.5, 0.5 );
*
* // converted explicitly from SRGBColorSpace to LinearSRGBColorSpace
* const color = new THREE.Color().setRGB( 0.5, 0.5, 0.5, SRGBColorSpace );
* ```
* If THREE.ColorManagement is disabled, no conversions occur. For details,
* see <i>Color management</i>. Iterating through a Color instance will yield
* its components (r, g, b) in the corresponding order. A Color can be initialised
* in any of the following ways:
* ```js
* //empty constructor - will default white
* const color1 = new THREE.Color();
*
* //Hexadecimal color (recommended)
* const color2 = new THREE.Color( 0xff0000 );
*
* //RGB string
* const color3 = new THREE.Color("rgb(255, 0, 0)");
* const color4 = new THREE.Color("rgb(100%, 0%, 0%)");
*
* //X11 color name - all 140 color names are supported.
* //Note the lack of CamelCase in the name
* const color5 = new THREE.Color( 'skyblue' );
* //HSL string
* const color6 = new THREE.Color("hsl(0, 100%, 50%)");
*
* //Separate RGB values between 0 and 1
* const color7 = new THREE.Color( 1, 0, 0 );
* ```
*/
var Color = class {
	/**
	* Constructs a new color.
	*
	* Note that standard method of specifying color in three.js is with a hexadecimal triplet,
	* and that method is used throughout the rest of the documentation.
	*
	* @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
	* not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
	* @param {number} [g] - The green component.
	* @param {number} [b] - The blue component.
	*/
	constructor(r, g, b) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isColor = true;
		/**
		* The red component.
		*
		* @type {number}
		* @default 1
		*/
		this.r = 1;
		/**
		* The green component.
		*
		* @type {number}
		* @default 1
		*/
		this.g = 1;
		/**
		* The blue component.
		*
		* @type {number}
		* @default 1
		*/
		this.b = 1;
		return this.set(r, g, b);
	}
	/**
	* Sets the colors's components from the given values.
	*
	* @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
	* not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
	* @param {number} [g] - The green component.
	* @param {number} [b] - The blue component.
	* @return {Color} A reference to this color.
	*/
	set(r, g, b) {
		if (g === void 0 && b === void 0) {
			const value = r;
			if (value && value.isColor) this.copy(value);
			else if (typeof value === "number") this.setHex(value);
			else if (typeof value === "string") this.setStyle(value);
		} else this.setRGB(r, g, b);
		return this;
	}
	/**
	* Sets the colors's components to the given scalar value.
	*
	* @param {number} scalar - The scalar value.
	* @return {Color} A reference to this color.
	*/
	setScalar(scalar) {
		this.r = scalar;
		this.g = scalar;
		this.b = scalar;
		return this;
	}
	/**
	* Sets this color from a hexadecimal value.
	*
	* @param {number} hex - The hexadecimal value.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setHex(hex, colorSpace = SRGBColorSpace) {
		hex = Math.floor(hex);
		this.r = (hex >> 16 & 255) / 255;
		this.g = (hex >> 8 & 255) / 255;
		this.b = (hex & 255) / 255;
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from RGB values.
	*
	* @param {number} r - Red channel value between `0.0` and `1.0`.
	* @param {number} g - Green channel value between `0.0` and `1.0`.
	* @param {number} b - Blue channel value between `0.0` and `1.0`.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setRGB(r, g, b, colorSpace = ColorManagement.workingColorSpace) {
		this.r = r;
		this.g = g;
		this.b = b;
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from HSL values.
	*
	* @param {number} h - Hue value between `0.0` and `1.0`.
	* @param {number} s - Saturation value between `0.0` and `1.0`.
	* @param {number} l - Lightness value between `0.0` and `1.0`.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setHSL(h, s, l, colorSpace = ColorManagement.workingColorSpace) {
		h = euclideanModulo(h, 1);
		s = clamp(s, 0, 1);
		l = clamp(l, 0, 1);
		if (s === 0) this.r = this.g = this.b = l;
		else {
			const p = l <= .5 ? l * (1 + s) : l + s - l * s;
			const q = 2 * l - p;
			this.r = hue2rgb(q, p, h + 1 / 3);
			this.g = hue2rgb(q, p, h);
			this.b = hue2rgb(q, p, h - 1 / 3);
		}
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
	* `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
	* any [X11 color name](https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart) -
	* all 140 color names are supported).
	*
	* @param {string} style - Color as a CSS-style string.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setStyle(style, colorSpace = SRGBColorSpace) {
		function handleAlpha(string) {
			if (string === void 0) return;
			if (parseFloat(string) < 1) warn("Color: Alpha component of " + style + " will be ignored.");
		}
		let m;
		if (m = /^(\w+)\(([^\)]*)\)/.exec(style)) {
			let color;
			const name = m[1];
			const components = m[2];
			switch (name) {
				case "rgb":
				case "rgba":
					if (color = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setRGB(Math.min(255, parseInt(color[1], 10)) / 255, Math.min(255, parseInt(color[2], 10)) / 255, Math.min(255, parseInt(color[3], 10)) / 255, colorSpace);
					}
					if (color = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setRGB(Math.min(100, parseFloat(color[1])) / 100, Math.min(100, parseFloat(color[2])) / 100, Math.min(100, parseFloat(color[3])) / 100, colorSpace);
					}
					break;
				case "hsl":
				case "hsla":
					if (color = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setHSL(parseFloat(color[1]) / 360, parseFloat(color[2]) / 100, parseFloat(color[3]) / 100, colorSpace);
					}
					break;
				default: warn("Color: Unknown color model " + style);
			}
		} else if (m = /^\#([A-Fa-f\d]+)$/.exec(style)) {
			const hex = m[1];
			const size = hex.length;
			if (size === 3) return this.setRGB(parseInt(hex.charAt(0), 16) / 15, parseInt(hex.charAt(1), 16) / 15, parseInt(hex.charAt(2), 16) / 15, colorSpace);
			else if (size === 6) return this.setHex(parseInt(hex, 16), colorSpace);
			else warn("Color: Invalid hex color " + style);
		} else if (style && style.length > 0) return this.setColorName(style, colorSpace);
		return this;
	}
	/**
	* Sets this color from a color name. Faster than {@link Color#setStyle} if
	* you don't need the other CSS-style formats.
	*
	* For convenience, the list of names is exposed in `Color.NAMES` as a hash.
	* ```js
	* Color.NAMES.aliceblue // returns 0xF0F8FF
	* ```
	*
	* @param {string} style - The color name.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setColorName(style, colorSpace = SRGBColorSpace) {
		const hex = _colorKeywords[style.toLowerCase()];
		if (hex !== void 0) this.setHex(hex, colorSpace);
		else warn("Color: Unknown color " + style);
		return this;
	}
	/**
	* Returns a new color with copied values from this instance.
	*
	* @return {Color} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	/**
	* Copies the values of the given color to this instance.
	*
	* @param {Color} color - The color to copy.
	* @return {Color} A reference to this color.
	*/
	copy(color) {
		this.r = color.r;
		this.g = color.g;
		this.b = color.b;
		return this;
	}
	/**
	* Copies the given color into this color, and then converts this color from
	* `SRGBColorSpace` to `LinearSRGBColorSpace`.
	*
	* @param {Color} color - The color to copy/convert.
	* @return {Color} A reference to this color.
	*/
	copySRGBToLinear(color) {
		this.r = SRGBToLinear(color.r);
		this.g = SRGBToLinear(color.g);
		this.b = SRGBToLinear(color.b);
		return this;
	}
	/**
	* Copies the given color into this color, and then converts this color from
	* `LinearSRGBColorSpace` to `SRGBColorSpace`.
	*
	* @param {Color} color - The color to copy/convert.
	* @return {Color} A reference to this color.
	*/
	copyLinearToSRGB(color) {
		this.r = LinearToSRGB(color.r);
		this.g = LinearToSRGB(color.g);
		this.b = LinearToSRGB(color.b);
		return this;
	}
	/**
	* Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
	*
	* @return {Color} A reference to this color.
	*/
	convertSRGBToLinear() {
		this.copySRGBToLinear(this);
		return this;
	}
	/**
	* Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
	*
	* @return {Color} A reference to this color.
	*/
	convertLinearToSRGB() {
		this.copyLinearToSRGB(this);
		return this;
	}
	/**
	* Returns the hexadecimal value of this color.
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {number} The hexadecimal value.
	*/
	getHex(colorSpace = SRGBColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		return Math.round(clamp(_color.r * 255, 0, 255)) * 65536 + Math.round(clamp(_color.g * 255, 0, 255)) * 256 + Math.round(clamp(_color.b * 255, 0, 255));
	}
	/**
	* Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {string} The hexadecimal value as a string.
	*/
	getHexString(colorSpace = SRGBColorSpace) {
		return ("000000" + this.getHex(colorSpace).toString(16)).slice(-6);
	}
	/**
	* Converts the colors RGB values into the HSL format and stores them into the
	* given target object.
	*
	* @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {{h:number,s:number,l:number}} The HSL representation of this color.
	*/
	getHSL(target, colorSpace = ColorManagement.workingColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		const r = _color.r, g = _color.g, b = _color.b;
		const max = Math.max(r, g, b);
		const min = Math.min(r, g, b);
		let hue, saturation;
		const lightness = (min + max) / 2;
		if (min === max) {
			hue = 0;
			saturation = 0;
		} else {
			const delta = max - min;
			saturation = lightness <= .5 ? delta / (max + min) : delta / (2 - max - min);
			switch (max) {
				case r:
					hue = (g - b) / delta + (g < b ? 6 : 0);
					break;
				case g:
					hue = (b - r) / delta + 2;
					break;
				case b: hue = (r - g) / delta + 4;
			}
			hue /= 6;
		}
		target.h = hue;
		target.s = saturation;
		target.l = lightness;
		return target;
	}
	/**
	* Returns the RGB values of this color and stores them into the given target object.
	*
	* @param {Color} target - The target color that is used to store the method's result.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} The RGB representation of this color.
	*/
	getRGB(target, colorSpace = ColorManagement.workingColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		target.r = _color.r;
		target.g = _color.g;
		target.b = _color.b;
		return target;
	}
	/**
	* Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {string} The CSS representation of this color.
	*/
	getStyle(colorSpace = SRGBColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		const r = _color.r, g = _color.g, b = _color.b;
		if (colorSpace !== "srgb") return `color(${colorSpace} ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)})`;
		return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
	}
	/**
	* Adds the given HSL values to this color's values.
	* Internally, this converts the color's RGB values to HSL, adds HSL
	* and then converts the color back to RGB.
	*
	* @param {number} h - Hue value between `0.0` and `1.0`.
	* @param {number} s - Saturation value between `0.0` and `1.0`.
	* @param {number} l - Lightness value between `0.0` and `1.0`.
	* @return {Color} A reference to this color.
	*/
	offsetHSL(h, s, l) {
		this.getHSL(_hslA);
		return this.setHSL(_hslA.h + h, _hslA.s + s, _hslA.l + l);
	}
	/**
	* Adds the RGB values of the given color to the RGB values of this color.
	*
	* @param {Color} color - The color to add.
	* @return {Color} A reference to this color.
	*/
	add(color) {
		this.r += color.r;
		this.g += color.g;
		this.b += color.b;
		return this;
	}
	/**
	* Adds the RGB values of the given colors and stores the result in this instance.
	*
	* @param {Color} color1 - The first color.
	* @param {Color} color2 - The second color.
	* @return {Color} A reference to this color.
	*/
	addColors(color1, color2) {
		this.r = color1.r + color2.r;
		this.g = color1.g + color2.g;
		this.b = color1.b + color2.b;
		return this;
	}
	/**
	* Adds the given scalar value to the RGB values of this color.
	*
	* @param {number} s - The scalar to add.
	* @return {Color} A reference to this color.
	*/
	addScalar(s) {
		this.r += s;
		this.g += s;
		this.b += s;
		return this;
	}
	/**
	* Subtracts the RGB values of the given color from the RGB values of this color.
	* The resulting components are clamped to a minimum of `0`.
	*
	* @param {Color} color - The color to subtract.
	* @return {Color} A reference to this color.
	*/
	sub(color) {
		this.r = Math.max(0, this.r - color.r);
		this.g = Math.max(0, this.g - color.g);
		this.b = Math.max(0, this.b - color.b);
		return this;
	}
	/**
	* Multiplies the RGB values of the given color with the RGB values of this color.
	*
	* @param {Color} color - The color to multiply.
	* @return {Color} A reference to this color.
	*/
	multiply(color) {
		this.r *= color.r;
		this.g *= color.g;
		this.b *= color.b;
		return this;
	}
	/**
	* Multiplies the given scalar value with the RGB values of this color.
	*
	* @param {number} s - The scalar to multiply.
	* @return {Color} A reference to this color.
	*/
	multiplyScalar(s) {
		this.r *= s;
		this.g *= s;
		this.b *= s;
		return this;
	}
	/**
	* Linearly interpolates this color's RGB values toward the RGB values of the
	* given color. The alpha argument can be thought of as the ratio between
	* the two colors, where `0.0` is this color and `1.0` is the first argument.
	*
	* @param {Color} color - The color to converge on.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerp(color, alpha) {
		this.r += (color.r - this.r) * alpha;
		this.g += (color.g - this.g) * alpha;
		this.b += (color.b - this.b) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given colors and stores the result in this instance.
	* The alpha argument can be thought of as the ratio between the two colors, where `0.0`
	* is the first and `1.0` is the second color.
	*
	* @param {Color} color1 - The first color.
	* @param {Color} color2 - The second color.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerpColors(color1, color2, alpha) {
		this.r = color1.r + (color2.r - color1.r) * alpha;
		this.g = color1.g + (color2.g - color1.g) * alpha;
		this.b = color1.b + (color2.b - color1.b) * alpha;
		return this;
	}
	/**
	* Linearly interpolates this color's HSL values toward the HSL values of the
	* given color. It differs from {@link Color#lerp} by not interpolating straight
	* from one color to the other, but instead going through all the hues in between
	* those two colors. The alpha argument can be thought of as the ratio between
	* the two colors, where 0.0 is this color and 1.0 is the first argument.
	*
	* @param {Color} color - The color to converge on.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerpHSL(color, alpha) {
		this.getHSL(_hslA);
		color.getHSL(_hslB);
		if (_hslA.s === 0) _hslA.h = _hslB.h;
		if (_hslB.s === 0) _hslB.h = _hslA.h;
		const h = lerp(_hslA.h, _hslB.h, alpha);
		const s = lerp(_hslA.s, _hslB.s, alpha);
		const l = lerp(_hslA.l, _hslB.l, alpha);
		this.setHSL(h, s, l);
		return this;
	}
	/**
	* Sets the color's RGB components from the given 3D vector.
	*
	* @param {Vector3} v - The vector to set.
	* @return {Color} A reference to this color.
	*/
	setFromVector3(v) {
		this.r = v.x;
		this.g = v.y;
		this.b = v.z;
		return this;
	}
	/**
	* Transforms this color with the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix.
	* @return {Color} A reference to this color.
	*/
	applyMatrix3(m) {
		const r = this.r, g = this.g, b = this.b;
		const e = m.elements;
		this.r = e[0] * r + e[3] * g + e[6] * b;
		this.g = e[1] * r + e[4] * g + e[7] * b;
		this.b = e[2] * r + e[5] * g + e[8] * b;
		return this;
	}
	/**
	* Returns `true` if this color is equal with the given one.
	*
	* @param {Color} c - The color to test for equality.
	* @return {boolean} Whether this bounding color is equal with the given one.
	*/
	equals(c) {
		return c.r === this.r && c.g === this.g && c.b === this.b;
	}
	/**
	* Sets this color's RGB components from the given array.
	*
	* @param {Array<number>} array - An array holding the RGB values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Color} A reference to this color.
	*/
	fromArray(array, offset = 0) {
		this.r = array[offset];
		this.g = array[offset + 1];
		this.b = array[offset + 2];
		return this;
	}
	/**
	* Writes the RGB components of this color to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the color components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The color components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.r;
		array[offset + 1] = this.g;
		array[offset + 2] = this.b;
		return array;
	}
	/**
	* Sets the components of this color from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding color data.
	* @param {number} index - The index into the attribute.
	* @return {Color} A reference to this color.
	*/
	fromBufferAttribute(attribute, index) {
		this.r = attribute.getX(index);
		this.g = attribute.getY(index);
		this.b = attribute.getZ(index);
		return this;
	}
	/**
	* This methods defines the serialization result of this class. Returns the color
	* as a hexadecimal value.
	*
	* @return {number} The hexadecimal value.
	*/
	toJSON() {
		return this.getHex();
	}
	*[Symbol.iterator]() {
		yield this.r;
		yield this.g;
		yield this.b;
	}
};
const _color = /*@__PURE__*/ new Color();
/**
* A dictionary with X11 color names.
*
* Note that multiple words such as Dark Orange become the string 'darkorange'.
*
* @static
* @type {Object}
*/
Color.NAMES = _colorKeywords;
const _v0$2 = /*@__PURE__*/ new Vector3();
const _v1$5 = /*@__PURE__*/ new Vector3();
const _v2$4 = /*@__PURE__*/ new Vector3();
const _v3$2 = /*@__PURE__*/ new Vector3();
const _vab = /*@__PURE__*/ new Vector3();
const _vac = /*@__PURE__*/ new Vector3();
const _vbc = /*@__PURE__*/ new Vector3();
const _vap = /*@__PURE__*/ new Vector3();
const _vbp = /*@__PURE__*/ new Vector3();
const _vcp = /*@__PURE__*/ new Vector3();
const _v40 = /*@__PURE__*/ new Vector4();
const _v41 = /*@__PURE__*/ new Vector4();
const _v42 = /*@__PURE__*/ new Vector4();
/**
* A geometric triangle as defined by three vectors representing its three corners.
*/
var Triangle = class Triangle {
	/**
	* Constructs a new triangle.
	*
	* @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
	* @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
	* @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
	*/
	constructor(a = new Vector3(), b = new Vector3(), c = new Vector3()) {
		/**
		* The first corner of the triangle.
		*
		* @type {Vector3}
		*/
		this.a = a;
		/**
		* The second corner of the triangle.
		*
		* @type {Vector3}
		*/
		this.b = b;
		/**
		* The third corner of the triangle.
		*
		* @type {Vector3}
		*/
		this.c = c;
	}
	/**
	* Computes the normal vector of a triangle.
	*
	* @param {Vector3} a - The first corner of the triangle.
	* @param {Vector3} b - The second corner of the triangle.
	* @param {Vector3} c - The third corner of the triangle.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The triangle's normal.
	*/
	static getNormal(a, b, c, target) {
		target.subVectors(c, b);
		_v0$2.subVectors(a, b);
		target.cross(_v0$2);
		const targetLengthSq = target.lengthSq();
		if (targetLengthSq > 0) return target.multiplyScalar(1 / Math.sqrt(targetLengthSq));
		return target.set(0, 0, 0);
	}
	/**
	* Computes a barycentric coordinates from the given vector.
	* Returns `null` if the triangle is degenerate.
	*
	* @param {Vector3} point - A point in 3D space.
	* @param {Vector3} a - The first corner of the triangle.
	* @param {Vector3} b - The second corner of the triangle.
	* @param {Vector3} c - The third corner of the triangle.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {?Vector3} The barycentric coordinates for the given point
	*/
	static getBarycoord(point, a, b, c, target) {
		_v0$2.subVectors(c, a);
		_v1$5.subVectors(b, a);
		_v2$4.subVectors(point, a);
		const dot00 = _v0$2.dot(_v0$2);
		const dot01 = _v0$2.dot(_v1$5);
		const dot02 = _v0$2.dot(_v2$4);
		const dot11 = _v1$5.dot(_v1$5);
		const dot12 = _v1$5.dot(_v2$4);
		const denom = dot00 * dot11 - dot01 * dot01;
		if (denom === 0) {
			target.set(0, 0, 0);
			return null;
		}
		const invDenom = 1 / denom;
		const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
		const v = (dot00 * dot12 - dot01 * dot02) * invDenom;
		return target.set(1 - u - v, v, u);
	}
	/**
	* Returns `true` if the given point, when projected onto the plane of the
	* triangle, lies within the triangle.
	*
	* @param {Vector3} point - The point in 3D space to test.
	* @param {Vector3} a - The first corner of the triangle.
	* @param {Vector3} b - The second corner of the triangle.
	* @param {Vector3} c - The third corner of the triangle.
	* @return {boolean} Whether the given point, when projected onto the plane of the
	* triangle, lies within the triangle or not.
	*/
	static containsPoint(point, a, b, c) {
		if (this.getBarycoord(point, a, b, c, _v3$2) === null) return false;
		return _v3$2.x >= 0 && _v3$2.y >= 0 && _v3$2.x + _v3$2.y <= 1;
	}
	/**
	* Computes the value barycentrically interpolated for the given point on the
	* triangle. Returns `null` if the triangle is degenerate.
	*
	* @param {Vector3} point - Position of interpolated point.
	* @param {Vector3} p1 - The first corner of the triangle.
	* @param {Vector3} p2 - The second corner of the triangle.
	* @param {Vector3} p3 - The third corner of the triangle.
	* @param {(Vector2|Vector3|Vector4)} v1 - Value to interpolate of first vertex.
	* @param {(Vector2|Vector3|Vector4)} v2 - Value to interpolate of second vertex.
	* @param {(Vector2|Vector3|Vector4)} v3 - Value to interpolate of third vertex.
	* @param {(Vector2|Vector3|Vector4)} target - The target vector that is used to store the method's result.
	* @return {?(Vector2|Vector3|Vector4)} The interpolated value.
	*/
	static getInterpolation(point, p1, p2, p3, v1, v2, v3, target) {
		if (this.getBarycoord(point, p1, p2, p3, _v3$2) === null) {
			target.x = 0;
			target.y = 0;
			if ("z" in target) target.z = 0;
			if ("w" in target) target.w = 0;
			return null;
		}
		target.setScalar(0);
		target.addScaledVector(v1, _v3$2.x);
		target.addScaledVector(v2, _v3$2.y);
		target.addScaledVector(v3, _v3$2.z);
		return target;
	}
	/**
	* Computes the value barycentrically interpolated for the given attribute and indices.
	*
	* @param {BufferAttribute} attr - The attribute to interpolate.
	* @param {number} i1 - Index of first vertex.
	* @param {number} i2 - Index of second vertex.
	* @param {number} i3 - Index of third vertex.
	* @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
	* @param {(Vector2|Vector3|Vector4)} target - The target vector that is used to store the method's result.
	* @return {(Vector2|Vector3|Vector4)} The interpolated attribute value.
	*/
	static getInterpolatedAttribute(attr, i1, i2, i3, barycoord, target) {
		_v40.setScalar(0);
		_v41.setScalar(0);
		_v42.setScalar(0);
		_v40.fromBufferAttribute(attr, i1);
		_v41.fromBufferAttribute(attr, i2);
		_v42.fromBufferAttribute(attr, i3);
		target.setScalar(0);
		target.addScaledVector(_v40, barycoord.x);
		target.addScaledVector(_v41, barycoord.y);
		target.addScaledVector(_v42, barycoord.z);
		return target;
	}
	/**
	* Returns `true` if the triangle is front facing when viewed along the given
	* direction, that is, its normal points against `direction`.
	*
	* @param {Vector3} a - The first corner of the triangle.
	* @param {Vector3} b - The second corner of the triangle.
	* @param {Vector3} c - The third corner of the triangle.
	* @param {Vector3} direction - The (normalized) direction vector.
	* @return {boolean} Whether the triangle is front facing when viewed along the given direction or not.
	*/
	static isFrontFacing(a, b, c, direction) {
		_v0$2.subVectors(c, b);
		_v1$5.subVectors(a, b);
		return _v0$2.cross(_v1$5).dot(direction) < 0;
	}
	/**
	* Sets the triangle's vertices by copying the given values.
	*
	* @param {Vector3} a - The first corner of the triangle.
	* @param {Vector3} b - The second corner of the triangle.
	* @param {Vector3} c - The third corner of the triangle.
	* @return {Triangle} A reference to this triangle.
	*/
	set(a, b, c) {
		this.a.copy(a);
		this.b.copy(b);
		this.c.copy(c);
		return this;
	}
	/**
	* Sets the triangle's vertices by copying the given array values.
	*
	* @param {Array<Vector3>} points - An array with 3D points.
	* @param {number} i0 - The array index representing the first corner of the triangle.
	* @param {number} i1 - The array index representing the second corner of the triangle.
	* @param {number} i2 - The array index representing the third corner of the triangle.
	* @return {Triangle} A reference to this triangle.
	*/
	setFromPointsAndIndices(points, i0, i1, i2) {
		this.a.copy(points[i0]);
		this.b.copy(points[i1]);
		this.c.copy(points[i2]);
		return this;
	}
	/**
	* Sets the triangle's vertices by copying the given attribute values.
	*
	* @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
	* @param {number} i0 - The attribute index representing the first corner of the triangle.
	* @param {number} i1 - The attribute index representing the second corner of the triangle.
	* @param {number} i2 - The attribute index representing the third corner of the triangle.
	* @return {Triangle} A reference to this triangle.
	*/
	setFromAttributeAndIndices(attribute, i0, i1, i2) {
		this.a.fromBufferAttribute(attribute, i0);
		this.b.fromBufferAttribute(attribute, i1);
		this.c.fromBufferAttribute(attribute, i2);
		return this;
	}
	/**
	* Returns a new triangle with copied values from this instance.
	*
	* @return {Triangle} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Copies the values of the given triangle to this instance.
	*
	* @param {Triangle} triangle - The triangle to copy.
	* @return {Triangle} A reference to this triangle.
	*/
	copy(triangle) {
		this.a.copy(triangle.a);
		this.b.copy(triangle.b);
		this.c.copy(triangle.c);
		return this;
	}
	/**
	* Computes the area of the triangle.
	*
	* @return {number} The triangle's area.
	*/
	getArea() {
		_v0$2.subVectors(this.c, this.b);
		_v1$5.subVectors(this.a, this.b);
		return _v0$2.cross(_v1$5).length() * .5;
	}
	/**
	* Computes the midpoint of the triangle.
	*
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The triangle's midpoint.
	*/
	getMidpoint(target) {
		return target.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
	}
	/**
	* Computes the normal of the triangle.
	*
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The triangle's normal.
	*/
	getNormal(target) {
		return Triangle.getNormal(this.a, this.b, this.c, target);
	}
	/**
	* Computes a plane the triangle lies within.
	*
	* @param {Plane} target - The target vector that is used to store the method's result.
	* @return {Plane} The plane the triangle lies within.
	*/
	getPlane(target) {
		return target.setFromCoplanarPoints(this.a, this.b, this.c);
	}
	/**
	* Computes a barycentric coordinates from the given vector.
	* Returns `null` if the triangle is degenerate.
	*
	* @param {Vector3} point - A point in 3D space.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {?Vector3} The barycentric coordinates for the given point
	*/
	getBarycoord(point, target) {
		return Triangle.getBarycoord(point, this.a, this.b, this.c, target);
	}
	/**
	* Computes the value barycentrically interpolated for the given point on the
	* triangle. Returns `null` if the triangle is degenerate.
	*
	* @param {Vector3} point - Position of interpolated point.
	* @param {(Vector2|Vector3|Vector4)} v1 - Value to interpolate of first vertex.
	* @param {(Vector2|Vector3|Vector4)} v2 - Value to interpolate of second vertex.
	* @param {(Vector2|Vector3|Vector4)} v3 - Value to interpolate of third vertex.
	* @param {(Vector2|Vector3|Vector4)} target - The target vector that is used to store the method's result.
	* @return {?(Vector2|Vector3|Vector4)} The interpolated value.
	*/
	getInterpolation(point, v1, v2, v3, target) {
		return Triangle.getInterpolation(point, this.a, this.b, this.c, v1, v2, v3, target);
	}
	/**
	* Returns `true` if the given point, when projected onto the plane of the
	* triangle, lies within the triangle.
	*
	* @param {Vector3} point - The point in 3D space to test.
	* @return {boolean} Whether the given point, when projected onto the plane of the
	* triangle, lies within the triangle or not.
	*/
	containsPoint(point) {
		return Triangle.containsPoint(point, this.a, this.b, this.c);
	}
	/**
	* Returns `true` if the triangle is front facing when viewed along the given
	* direction, that is, its normal points against `direction`.
	*
	* @param {Vector3} direction - The (normalized) direction vector.
	* @return {boolean} Whether the triangle is front facing when viewed along the given direction or not.
	*/
	isFrontFacing(direction) {
		return Triangle.isFrontFacing(this.a, this.b, this.c, direction);
	}
	/**
	* Returns `true` if this triangle intersects with the given box.
	*
	* @param {Box3} box - The box to intersect.
	* @return {boolean} Whether this triangle intersects with the given box or not.
	*/
	intersectsBox(box) {
		return box.intersectsTriangle(this);
	}
	/**
	* Returns the closest point on the triangle to the given point.
	*
	* @param {Vector3} p - The point to compute the closest point for.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The closest point on the triangle.
	*/
	closestPointToPoint(p, target) {
		const a = this.a, b = this.b, c = this.c;
		let v, w;
		_vab.subVectors(b, a);
		_vac.subVectors(c, a);
		_vap.subVectors(p, a);
		const d1 = _vab.dot(_vap);
		const d2 = _vac.dot(_vap);
		if (d1 <= 0 && d2 <= 0) return target.copy(a);
		_vbp.subVectors(p, b);
		const d3 = _vab.dot(_vbp);
		const d4 = _vac.dot(_vbp);
		if (d3 >= 0 && d4 <= d3) return target.copy(b);
		const vc = d1 * d4 - d3 * d2;
		if (vc <= 0 && d1 >= 0 && d3 <= 0 && d1 - d3 > 0) {
			v = d1 / (d1 - d3);
			return target.copy(a).addScaledVector(_vab, v);
		}
		_vcp.subVectors(p, c);
		const d5 = _vab.dot(_vcp);
		const d6 = _vac.dot(_vcp);
		if (d6 >= 0 && d5 <= d6) return target.copy(c);
		const vb = d5 * d2 - d1 * d6;
		if (vb <= 0 && d2 >= 0 && d6 <= 0) {
			w = d2 / (d2 - d6);
			return target.copy(a).addScaledVector(_vac, w);
		}
		const va = d3 * d6 - d5 * d4;
		if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
			_vbc.subVectors(c, b);
			w = (d4 - d3) / (d4 - d3 + (d5 - d6));
			return target.copy(b).addScaledVector(_vbc, w);
		}
		const denom = 1 / (va + vb + vc);
		v = vb * denom;
		w = vc * denom;
		return target.copy(a).addScaledVector(_vab, v).addScaledVector(_vac, w);
	}
	/**
	* Returns `true` if this triangle is equal with the given one.
	*
	* @param {Triangle} triangle - The triangle to test for equality.
	* @return {boolean} Whether this triangle is equal with the given one.
	*/
	equals(triangle) {
		return triangle.a.equals(this.a) && triangle.b.equals(this.b) && triangle.c.equals(this.c);
	}
};
/**
* Represents an axis-aligned bounding box (AABB) in 3D space.
*/
var Box3 = class {
	/**
	* Constructs a new bounding box.
	*
	* @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
	* @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
	*/
	constructor(min = new Vector3(1e400, 1e400, 1e400), max = new Vector3(-1e400, -1e400, -1e400)) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isBox3 = true;
		/**
		* The lower boundary of the box.
		*
		* @type {Vector3}
		*/
		this.min = min;
		/**
		* The upper boundary of the box.
		*
		* @type {Vector3}
		*/
		this.max = max;
	}
	/**
	* Sets the lower and upper boundaries of this box.
	* Please note that this method only copies the values from the given objects.
	*
	* @param {Vector3} min - The lower boundary of the box.
	* @param {Vector3} max - The upper boundary of the box.
	* @return {Box3} A reference to this bounding box.
	*/
	set(min, max) {
		this.min.copy(min);
		this.max.copy(max);
		return this;
	}
	/**
	* Sets the upper and lower bounds of this box so it encloses the position data
	* in the given array.
	*
	* @param {Array<number>} array - An array holding 3D position data.
	* @return {Box3} A reference to this bounding box.
	*/
	setFromArray(array) {
		this.makeEmpty();
		for (let i = 0, il = array.length; i < il; i += 3) this.expandByPoint(_vector$b.fromArray(array, i));
		return this;
	}
	/**
	* Sets the upper and lower bounds of this box so it encloses the position data
	* in the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
	* @return {Box3} A reference to this bounding box.
	*/
	setFromBufferAttribute(attribute) {
		this.makeEmpty();
		for (let i = 0, il = attribute.count; i < il; i++) this.expandByPoint(_vector$b.fromBufferAttribute(attribute, i));
		return this;
	}
	/**
	* Sets the upper and lower bounds of this box so it encloses the position data
	* in the given array.
	*
	* @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
	* @return {Box3} A reference to this bounding box.
	*/
	setFromPoints(points) {
		this.makeEmpty();
		for (let i = 0, il = points.length; i < il; i++) this.expandByPoint(points[i]);
		return this;
	}
	/**
	* Centers this box on the given center vector and sets this box's width, height and
	* depth to the given size values.
	*
	* @param {Vector3} center - The center of the box.
	* @param {Vector3} size - The x, y and z dimensions of the box.
	* @return {Box3} A reference to this bounding box.
	*/
	setFromCenterAndSize(center, size) {
		const halfSize = _vector$b.copy(size).multiplyScalar(.5);
		this.min.copy(center).sub(halfSize);
		this.max.copy(center).add(halfSize);
		return this;
	}
	/**
	* Computes the world-axis-aligned bounding box for the given 3D object
	* (including its children), accounting for the object's, and children's,
	* world transforms. The function may result in a larger box than strictly necessary.
	*
	* Note: To compute the correct bounding box, make sure the given 3D object
	* has an up-to-date world matrix that reflects the current transformation of its
	* ancestor nodes. Call `object.updateWorldMatrix( true, false )` beforehand if
	* you're unsure.
	*
	* @param {Object3D} object - The 3D object to compute the bounding box for.
	* @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
	* world-axis-aligned bounding box at the expense of more computation.
	* @return {Box3} A reference to this bounding box.
	*/
	setFromObject(object, precise = false) {
		this.makeEmpty();
		return this.expandByObject(object, precise);
	}
	/**
	* Returns a new box with copied values from this instance.
	*
	* @return {Box3} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Copies the values of the given box to this instance.
	*
	* @param {Box3} box - The box to copy.
	* @return {Box3} A reference to this bounding box.
	*/
	copy(box) {
		this.min.copy(box.min);
		this.max.copy(box.max);
		return this;
	}
	/**
	* Makes this box empty which means in encloses a zero space in 3D.
	*
	* @return {Box3} A reference to this bounding box.
	*/
	makeEmpty() {
		this.min.x = this.min.y = this.min.z = 1e400;
		this.max.x = this.max.y = this.max.z = -1e400;
		return this;
	}
	/**
	* Returns true if this box includes zero points within its bounds.
	* Note that a box with equal lower and upper bounds still includes one
	* point, the one both bounds share.
	*
	* @return {boolean} Whether this box is empty or not.
	*/
	isEmpty() {
		return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
	}
	/**
	* Returns the center point of this box.
	*
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The center point.
	*/
	getCenter(target) {
		return this.isEmpty() ? target.set(0, 0, 0) : target.addVectors(this.min, this.max).multiplyScalar(.5);
	}
	/**
	* Returns the dimensions of this box.
	*
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The size.
	*/
	getSize(target) {
		return this.isEmpty() ? target.set(0, 0, 0) : target.subVectors(this.max, this.min);
	}
	/**
	* Expands the boundaries of this box to include the given point.
	*
	* @param {Vector3} point - The point that should be included by the bounding box.
	* @return {Box3} A reference to this bounding box.
	*/
	expandByPoint(point) {
		this.min.min(point);
		this.max.max(point);
		return this;
	}
	/**
	* Expands this box equilaterally by the given vector. The width of this
	* box will be expanded by the x component of the vector in both
	* directions. The height of this box will be expanded by the y component of
	* the vector in both directions. The depth of this box will be
	* expanded by the z component of the vector in both directions.
	*
	* @param {Vector3} vector - The vector that should expand the bounding box.
	* @return {Box3} A reference to this bounding box.
	*/
	expandByVector(vector) {
		this.min.sub(vector);
		this.max.add(vector);
		return this;
	}
	/**
	* Expands each dimension of the box by the given scalar. If negative, the
	* dimensions of the box will be contracted.
	*
	* @param {number} scalar - The scalar value that should expand the bounding box.
	* @return {Box3} A reference to this bounding box.
	*/
	expandByScalar(scalar) {
		this.min.addScalar(-scalar);
		this.max.addScalar(scalar);
		return this;
	}
	/**
	* Expands the boundaries of this box to include the given 3D object and
	* its children, accounting for the object's, and children's, world
	* transforms. The function may result in a larger box than strictly
	* necessary (unless the precise parameter is set to true).
	*
	* @param {Object3D} object - The 3D object that should expand the bounding box.
	* @param {boolean} [precise=false] - If set to `true`, the method expands the bounding box
	* as little as necessary at the expense of more computation.
	* @return {Box3} A reference to this bounding box.
	*/
	expandByObject(object, precise = false) {
		object.updateWorldMatrix(false, false);
		const geometry = object.geometry;
		if (geometry !== void 0) {
			const positionAttribute = geometry.getAttribute("position");
			if (precise === true && positionAttribute !== void 0 && object.isInstancedMesh !== true && object.isBatchedMesh !== true) for (let i = 0, l = positionAttribute.count; i < l; i++) {
				if (object.isMesh === true) object.getVertexPosition(i, _vector$b);
				else _vector$b.fromBufferAttribute(positionAttribute, i);
				_vector$b.applyMatrix4(object.matrixWorld);
				this.expandByPoint(_vector$b);
			}
			else {
				if (object.boundingBox !== void 0) {
					if (object.boundingBox === null) object.computeBoundingBox();
					_box$4.copy(object.boundingBox);
				} else {
					if (geometry.boundingBox === null) geometry.computeBoundingBox();
					_box$4.copy(geometry.boundingBox);
				}
				_box$4.applyMatrix4(object.matrixWorld);
				this.union(_box$4);
			}
		}
		const children = object.children;
		for (let i = 0, l = children.length; i < l; i++) this.expandByObject(children[i], precise);
		return this;
	}
	/**
	* Returns `true` if the given point lies within or on the boundaries of this box.
	*
	* @param {Vector3} point - The point to test.
	* @return {boolean} Whether the bounding box contains the given point or not.
	*/
	containsPoint(point) {
		return point.x >= this.min.x && point.x <= this.max.x && point.y >= this.min.y && point.y <= this.max.y && point.z >= this.min.z && point.z <= this.max.z;
	}
	/**
	* Returns `true` if this bounding box includes the entirety of the given bounding box.
	* If this box and the given one are identical, this function also returns `true`.
	*
	* @param {Box3} box - The bounding box to test.
	* @return {boolean} Whether the bounding box contains the given bounding box or not.
	*/
	containsBox(box) {
		return this.min.x <= box.min.x && box.max.x <= this.max.x && this.min.y <= box.min.y && box.max.y <= this.max.y && this.min.z <= box.min.z && box.max.z <= this.max.z;
	}
	/**
	* Returns a point as a proportion of this box's width, height and depth.
	*
	* @param {Vector3} point - A point in 3D space.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} A point as a proportion of this box's width, height and depth.
	*/
	getParameter(point, target) {
		return target.set((point.x - this.min.x) / (this.max.x - this.min.x), (point.y - this.min.y) / (this.max.y - this.min.y), (point.z - this.min.z) / (this.max.z - this.min.z));
	}
	/**
	* Returns `true` if the given bounding box intersects with this bounding box.
	*
	* @param {Box3} box - The bounding box to test.
	* @return {boolean} Whether the given bounding box intersects with this bounding box.
	*/
	intersectsBox(box) {
		return box.max.x >= this.min.x && box.min.x <= this.max.x && box.max.y >= this.min.y && box.min.y <= this.max.y && box.max.z >= this.min.z && box.min.z <= this.max.z;
	}
	/**
	* Returns `true` if the given bounding sphere intersects with this bounding box.
	*
	* @param {Sphere} sphere - The bounding sphere to test.
	* @return {boolean} Whether the given bounding sphere intersects with this bounding box.
	*/
	intersectsSphere(sphere) {
		if (sphere.isEmpty()) return false;
		this.clampPoint(sphere.center, _vector$b);
		return _vector$b.distanceToSquared(sphere.center) <= sphere.radius * sphere.radius;
	}
	/**
	* Returns `true` if the given plane intersects with this bounding box.
	*
	* @param {Plane} plane - The plane to test.
	* @return {boolean} Whether the given plane intersects with this bounding box.
	*/
	intersectsPlane(plane) {
		let min, max;
		if (plane.normal.x > 0) {
			min = plane.normal.x * this.min.x;
			max = plane.normal.x * this.max.x;
		} else {
			min = plane.normal.x * this.max.x;
			max = plane.normal.x * this.min.x;
		}
		if (plane.normal.y > 0) {
			min += plane.normal.y * this.min.y;
			max += plane.normal.y * this.max.y;
		} else {
			min += plane.normal.y * this.max.y;
			max += plane.normal.y * this.min.y;
		}
		if (plane.normal.z > 0) {
			min += plane.normal.z * this.min.z;
			max += plane.normal.z * this.max.z;
		} else {
			min += plane.normal.z * this.max.z;
			max += plane.normal.z * this.min.z;
		}
		return min <= -plane.constant && max >= -plane.constant;
	}
	/**
	* Returns `true` if the given triangle intersects with this bounding box.
	*
	* @param {Triangle} triangle - The triangle to test.
	* @return {boolean} Whether the given triangle intersects with this bounding box.
	*/
	intersectsTriangle(triangle) {
		if (this.isEmpty()) return false;
		this.getCenter(_center);
		_extents.subVectors(this.max, _center);
		_v0$1.subVectors(triangle.a, _center);
		_v1$4.subVectors(triangle.b, _center);
		_v2$3.subVectors(triangle.c, _center);
		if (!satForAxes(_aabbAxes, _v0$1, _v1$4, _v2$3, _extents)) return false;
		_f0.subVectors(_v1$4, _v0$1);
		_f1.subVectors(_v2$3, _v1$4);
		_f2.subVectors(_v0$1, _v2$3);
		let axes = [
			0,
			-_f0.z,
			_f0.y,
			0,
			-_f1.z,
			_f1.y,
			0,
			-_f2.z,
			_f2.y,
			_f0.z,
			0,
			-_f0.x,
			_f1.z,
			0,
			-_f1.x,
			_f2.z,
			0,
			-_f2.x,
			-_f0.y,
			_f0.x,
			0,
			-_f1.y,
			_f1.x,
			0,
			-_f2.y,
			_f2.x,
			0
		];
		if (!satForAxes(axes, _v0$1, _v1$4, _v2$3, _extents)) return false;
		_triangleNormal.crossVectors(_f0, _f1);
		axes = [
			_triangleNormal.x,
			_triangleNormal.y,
			_triangleNormal.z
		];
		return satForAxes(axes, _v0$1, _v1$4, _v2$3, _extents);
	}
	/**
	* Clamps the given point within the bounds of this box.
	*
	* @param {Vector3} point - The point to clamp.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The clamped point.
	*/
	clampPoint(point, target) {
		return target.copy(point).clamp(this.min, this.max);
	}
	/**
	* Returns the euclidean distance from any edge of this box to the specified point. If
	* the given point lies inside of this box, the distance will be `0`.
	*
	* @param {Vector3} point - The point to compute the distance to.
	* @return {number} The euclidean distance.
	*/
	distanceToPoint(point) {
		return this.clampPoint(point, _vector$b).distanceTo(point);
	}
	/**
	* Returns a bounding sphere that encloses this bounding box.
	*
	* @param {Sphere} target - The target sphere that is used to store the method's result.
	* @return {Sphere} The bounding sphere that encloses this bounding box.
	*/
	getBoundingSphere(target) {
		if (this.isEmpty()) target.makeEmpty();
		else {
			this.getCenter(target.center);
			target.radius = this.getSize(_vector$b).length() * .5;
		}
		return target;
	}
	/**
	* Computes the intersection of this bounding box and the given one, setting the upper
	* bound of this box to the lesser of the two boxes' upper bounds and the
	* lower bound of this box to the greater of the two boxes' lower bounds. If
	* there's no overlap, makes this box empty.
	*
	* @param {Box3} box - The bounding box to intersect with.
	* @return {Box3} A reference to this bounding box.
	*/
	intersect(box) {
		this.min.max(box.min);
		this.max.min(box.max);
		if (this.isEmpty()) this.makeEmpty();
		return this;
	}
	/**
	* Computes the union of this box and another and the given one, setting the upper
	* bound of this box to the greater of the two boxes' upper bounds and the
	* lower bound of this box to the lesser of the two boxes' lower bounds.
	*
	* @param {Box3} box - The bounding box that will be unioned with this instance.
	* @return {Box3} A reference to this bounding box.
	*/
	union(box) {
		this.min.min(box.min);
		this.max.max(box.max);
		return this;
	}
	/**
	* Transforms this bounding box by the given 4x4 transformation matrix.
	*
	* @param {Matrix4} matrix - The transformation matrix.
	* @return {Box3} A reference to this bounding box.
	*/
	applyMatrix4(matrix) {
		if (this.isEmpty()) return this;
		_points[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(matrix);
		_points[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(matrix);
		_points[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(matrix);
		_points[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(matrix);
		_points[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(matrix);
		_points[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(matrix);
		_points[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(matrix);
		_points[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(matrix);
		this.setFromPoints(_points);
		return this;
	}
	/**
	* Adds the given offset to both the upper and lower bounds of this bounding box,
	* effectively moving it in 3D space.
	*
	* @param {Vector3} offset - The offset that should be used to translate the bounding box.
	* @return {Box3} A reference to this bounding box.
	*/
	translate(offset) {
		this.min.add(offset);
		this.max.add(offset);
		return this;
	}
	/**
	* Returns `true` if this bounding box is equal with the given one.
	*
	* @param {Box3} box - The box to test for equality.
	* @return {boolean} Whether this bounding box is equal with the given one.
	*/
	equals(box) {
		return box.min.equals(this.min) && box.max.equals(this.max);
	}
	/**
	* Returns a serialized structure of the bounding box.
	*
	* @return {Object} Serialized structure with fields representing the object state.
	*/
	toJSON() {
		return {
			min: this.min.toArray(),
			max: this.max.toArray()
		};
	}
	/**
	* Sets this bounding box from the given serialized structure.
	*
	* @param {Object} json - The serialized json to set the box from.
	* @return {Box3} A reference to this bounding box.
	*/
	fromJSON(json) {
		this.min.fromArray(json.min);
		this.max.fromArray(json.max);
		return this;
	}
};
const _points = [
	/*@__PURE__*/ new Vector3(),
	/*@__PURE__*/ new Vector3(),
	/*@__PURE__*/ new Vector3(),
	/*@__PURE__*/ new Vector3(),
	/*@__PURE__*/ new Vector3(),
	/*@__PURE__*/ new Vector3(),
	/*@__PURE__*/ new Vector3(),
	/*@__PURE__*/ new Vector3()
];
const _vector$b = /*@__PURE__*/ new Vector3();
const _box$4 = /*@__PURE__*/ new Box3();
const _v0$1 = /*@__PURE__*/ new Vector3();
const _v1$4 = /*@__PURE__*/ new Vector3();
const _v2$3 = /*@__PURE__*/ new Vector3();
const _f0 = /*@__PURE__*/ new Vector3();
const _f1 = /*@__PURE__*/ new Vector3();
const _f2 = /*@__PURE__*/ new Vector3();
const _center = /*@__PURE__*/ new Vector3();
const _extents = /*@__PURE__*/ new Vector3();
const _triangleNormal = /*@__PURE__*/ new Vector3();
const _testAxis = /*@__PURE__*/ new Vector3();
const _aabbAxes = [
	1,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1
];
function satForAxes(axes, v0, v1, v2, extents) {
	for (let i = 0, j = axes.length - 3; i <= j; i += 3) {
		_testAxis.fromArray(axes, i);
		const r = extents.x * Math.abs(_testAxis.x) + extents.y * Math.abs(_testAxis.y) + extents.z * Math.abs(_testAxis.z);
		const p0 = v0.dot(_testAxis);
		const p1 = v1.dot(_testAxis);
		const p2 = v2.dot(_testAxis);
		if (Math.max(-Math.max(p0, p1, p2), Math.min(p0, p1, p2)) > r) return false;
	}
	return true;
}
const _vector$a = /*@__PURE__*/ new Vector3();
const _vector2$1 = /*@__PURE__*/ new Vector2();
let _id$2 = 0;
/**
* This class stores data for an attribute (such as vertex positions, face
* indices, normals, colors, UVs, and any custom attributes ) associated with
* a geometry, which allows for more efficient passing of data to the GPU.
*
* When working with vector-like data, the `fromBufferAttribute( attribute, index )`
* helper methods on vector and color class might be helpful. E.g. {@link Vector3#fromBufferAttribute}.
*/
var BufferAttribute = class extends EventDispatcher {
	/**
	* Constructs a new buffer attribute.
	*
	* @param {TypedArray} array - The array holding the attribute data.
	* @param {number} itemSize - The item size.
	* @param {boolean} [normalized=false] - Whether the data are normalized or not.
	*/
	constructor(array, itemSize, normalized = false) {
		super();
		if (Array.isArray(array)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isBufferAttribute = true;
		/**
		* The ID of the buffer attribute.
		*
		* @name BufferAttribute#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _id$2++ });
		/**
		* The name of the buffer attribute.
		*
		* @type {string}
		*/
		this.name = "";
		/**
		* The array holding the attribute data. It should have `itemSize * numVertices`
		* elements, where `numVertices` is the number of vertices in the associated geometry.
		*
		* @type {TypedArray}
		*/
		this.array = array;
		/**
		* The number of values of the array that should be associated with a particular vertex.
		* For instance, if this attribute is storing a 3-component vector (such as a position,
		* normal, or color), then the value should be `3`.
		*
		* @type {number}
		*/
		this.itemSize = itemSize;
		/**
		* Represents the number of items this buffer attribute stores. It is internally computed
		* by dividing the `array` length by the `itemSize`.
		*
		* @type {number}
		* @readonly
		*/
		this.count = array !== void 0 ? array.length / itemSize : 0;
		/**
		* Applies to integer data only. Indicates how the underlying data in the buffer maps to
		* the values in the GLSL code. For instance, if `array` is an instance of `UInt16Array`,
		* and `normalized` is `true`, the values `0 - +65535` in the array data will be mapped to
		* `0.0f - +1.0f` in the GLSL attribute. If `normalized` is `false`, the values will be converted
		* to floats unmodified, i.e. `65535` becomes `65535.0f`.
		*
		* @type {boolean}
		*/
		this.normalized = normalized;
		/**
		* Defines the intended usage pattern of the data store for optimization purposes.
		*
		* Note: After the initial use of a buffer, its usage cannot be changed. Instead,
		* instantiate a new one and set the desired usage before the next render.
		*
		* @type {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)}
		* @default StaticDrawUsage
		*/
		this.usage = StaticDrawUsage;
		/**
		* This can be used to only update some components of stored vectors (for example, just the
		* component related to color). Use the `addUpdateRange()` function to add ranges to this array.
		*
		* @type {Array<Object>}
		*/
		this.updateRanges = [];
		/**
		* Configures the bound GPU type for use in shaders.
		*
		* Note: this only has an effect for integer arrays and is not configurable for float arrays.
		* For lower precision float types, use `Float16BufferAttribute`.
		*
		* @type {(FloatType|IntType)}
		* @default FloatType
		*/
		this.gpuType = FloatType;
		/**
		* A version number, incremented every time the `needsUpdate` is set to `true`.
		*
		* @type {number}
		*/
		this.version = 0;
		/**
		* Cached normalization factor, see {@link MathUtils#getNormalizationScale}.
		*
		* @private
		* @type {number|undefined}
		*/
		this._normalizationScale = array !== void 0 ? getNormalizationScale(array) : void 0;
	}
	/**
	* A callback function that is executed after the renderer has transferred the attribute
	* array data to the GPU.
	*/
	onUploadCallback() {}
	/**
	* Flag to indicate that this attribute has changed and should be re-sent to
	* the GPU. Set this to `true` when you modify the value of the array.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsUpdate(value) {
		if (value === true) this.version++;
	}
	/**
	* Sets the usage of this buffer attribute.
	*
	* @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
	* @return {BufferAttribute} A reference to this buffer attribute.
	*/
	setUsage(value) {
		this.usage = value;
		return this;
	}
	/**
	* Adds a range of data in the data array to be updated on the GPU. The ranges are
	* applied with the next upload triggered via `needsUpdate` and cleared afterwards.
	*
	* @param {number} start - The index into the array (in elements, not items) at which to start the update.
	* @param {number} count - The number of components to update.
	*/
	addUpdateRange(start, count) {
		this.updateRanges.push({
			start,
			count
		});
	}
	/**
	* Clears the update ranges.
	*/
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	/**
	* Copies the values of the given buffer attribute to this instance.
	*
	* @param {BufferAttribute} source - The buffer attribute to copy.
	* @return {BufferAttribute} A reference to this instance.
	*/
	copy(source) {
		this.name = source.name;
		this.array = new source.array.constructor(source.array);
		this.itemSize = source.itemSize;
		this.count = source.count;
		this.normalized = source.normalized;
		this.usage = source.usage;
		this.gpuType = source.gpuType;
		this._normalizationScale = source._normalizationScale;
		return this;
	}
	/**
	* Copies a vector from the given buffer attribute to this one. The start
	* and destination position in the attribute buffers are represented by the
	* given indices.
	*
	* @param {number} index1 - The destination index into this buffer attribute.
	* @param {BufferAttribute} attribute - The buffer attribute to copy from.
	* @param {number} index2 - The source index into the given buffer attribute.
	* @return {BufferAttribute} A reference to this instance.
	*/
	copyAt(index1, attribute, index2) {
		index1 *= this.itemSize;
		index2 *= attribute.itemSize;
		for (let i = 0, l = this.itemSize; i < l; i++) this.array[index1 + i] = attribute.array[index2 + i];
		return this;
	}
	/**
	* Copies the given array data into this buffer attribute.
	*
	* @param {(TypedArray|Array)} array - The array to copy.
	* @return {BufferAttribute} A reference to this instance.
	*/
	copyArray(array) {
		this.array.set(array);
		return this;
	}
	/**
	* Applies the given 3x3 matrix to the given attribute. Works with
	* item size `2` and `3`.
	*
	* @param {Matrix3} m - The matrix to apply.
	* @return {BufferAttribute} A reference to this instance.
	*/
	applyMatrix3(m) {
		if (this.itemSize === 2) for (let i = 0, l = this.count; i < l; i++) {
			_vector2$1.fromBufferAttribute(this, i);
			_vector2$1.applyMatrix3(m);
			this.setXY(i, _vector2$1.x, _vector2$1.y);
		}
		else if (this.itemSize === 3) for (let i = 0, l = this.count; i < l; i++) {
			_vector$a.fromBufferAttribute(this, i);
			_vector$a.applyMatrix3(m);
			this.setXYZ(i, _vector$a.x, _vector$a.y, _vector$a.z);
		}
		return this;
	}
	/**
	* Applies the given 4x4 matrix to the given attribute. Only works with
	* item size `3`.
	*
	* @param {Matrix4} m - The matrix to apply.
	* @return {BufferAttribute} A reference to this instance.
	*/
	applyMatrix4(m) {
		for (let i = 0, l = this.count; i < l; i++) {
			_vector$a.fromBufferAttribute(this, i);
			_vector$a.applyMatrix4(m);
			this.setXYZ(i, _vector$a.x, _vector$a.y, _vector$a.z);
		}
		return this;
	}
	/**
	* Applies the given 3x3 normal matrix to the given attribute. Only works with
	* item size `3`.
	*
	* @param {Matrix3} m - The normal matrix to apply.
	* @return {BufferAttribute} A reference to this instance.
	*/
	applyNormalMatrix(m) {
		for (let i = 0, l = this.count; i < l; i++) {
			_vector$a.fromBufferAttribute(this, i);
			_vector$a.applyNormalMatrix(m);
			this.setXYZ(i, _vector$a.x, _vector$a.y, _vector$a.z);
		}
		return this;
	}
	/**
	* Applies the given 4x4 matrix to the given attribute. Only works with
	* item size `3` and with direction vectors.
	*
	* @param {Matrix4} m - The matrix to apply.
	* @return {BufferAttribute} A reference to this instance.
	*/
	transformDirection(m) {
		for (let i = 0, l = this.count; i < l; i++) {
			_vector$a.fromBufferAttribute(this, i);
			_vector$a.transformDirection(m);
			this.setXYZ(i, _vector$a.x, _vector$a.y, _vector$a.z);
		}
		return this;
	}
	/**
	* Sets the given array data in the buffer attribute.
	*
	* @param {(TypedArray|Array)} value - The array data to set.
	* @param {number} [offset=0] - The offset in this buffer attribute's array.
	* @return {BufferAttribute} A reference to this instance.
	*/
	set(value, offset = 0) {
		this.array.set(value, offset);
		return this;
	}
	/**
	* Returns the given component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} component - The component index.
	* @return {number} The returned value.
	*/
	getComponent(index, component) {
		let value = this.array[index * this.itemSize + component];
		if (this.normalized) value = this._denormalize(value);
		return value;
	}
	/**
	* Sets the given value to the given component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} component - The component index.
	* @param {number} value - The value to set.
	* @return {BufferAttribute} A reference to this instance.
	*/
	setComponent(index, component, value) {
		if (this.normalized) value = this._normalize(value);
		this.array[index * this.itemSize + component] = value;
		return this;
	}
	/**
	* Returns the x component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @return {number} The x component.
	*/
	getX(index) {
		let x = this.array[index * this.itemSize];
		if (this.normalized) x = this._denormalize(x);
		return x;
	}
	/**
	* Sets the x component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} x - The value to set.
	* @return {BufferAttribute} A reference to this instance.
	*/
	setX(index, x) {
		if (this.normalized) x = this._normalize(x);
		this.array[index * this.itemSize] = x;
		return this;
	}
	/**
	* Returns the y component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @return {number} The y component.
	*/
	getY(index) {
		let y = this.array[index * this.itemSize + 1];
		if (this.normalized) y = this._denormalize(y);
		return y;
	}
	/**
	* Sets the y component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} y - The value to set.
	* @return {BufferAttribute} A reference to this instance.
	*/
	setY(index, y) {
		if (this.normalized) y = this._normalize(y);
		this.array[index * this.itemSize + 1] = y;
		return this;
	}
	/**
	* Returns the z component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @return {number} The z component.
	*/
	getZ(index) {
		let z = this.array[index * this.itemSize + 2];
		if (this.normalized) z = this._denormalize(z);
		return z;
	}
	/**
	* Sets the z component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} z - The value to set.
	* @return {BufferAttribute} A reference to this instance.
	*/
	setZ(index, z) {
		if (this.normalized) z = this._normalize(z);
		this.array[index * this.itemSize + 2] = z;
		return this;
	}
	/**
	* Returns the w component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @return {number} The w component.
	*/
	getW(index) {
		let w = this.array[index * this.itemSize + 3];
		if (this.normalized) w = this._denormalize(w);
		return w;
	}
	/**
	* Sets the w component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} w - The value to set.
	* @return {BufferAttribute} A reference to this instance.
	*/
	setW(index, w) {
		if (this.normalized) w = this._normalize(w);
		this.array[index * this.itemSize + 3] = w;
		return this;
	}
	/**
	* Sets the x and y component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} x - The value for the x component to set.
	* @param {number} y - The value for the y component to set.
	* @return {BufferAttribute} A reference to this instance.
	*/
	setXY(index, x, y) {
		index *= this.itemSize;
		if (this.normalized) {
			x = this._normalize(x);
			y = this._normalize(y);
		}
		this.array[index + 0] = x;
		this.array[index + 1] = y;
		return this;
	}
	/**
	* Sets the x, y and z component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} x - The value for the x component to set.
	* @param {number} y - The value for the y component to set.
	* @param {number} z - The value for the z component to set.
	* @return {BufferAttribute} A reference to this instance.
	*/
	setXYZ(index, x, y, z) {
		index *= this.itemSize;
		if (this.normalized) {
			x = this._normalize(x);
			y = this._normalize(y);
			z = this._normalize(z);
		}
		this.array[index + 0] = x;
		this.array[index + 1] = y;
		this.array[index + 2] = z;
		return this;
	}
	/**
	* Sets the x, y, z and w component of the vector at the given index.
	*
	* @param {number} index - The index into the buffer attribute.
	* @param {number} x - The value for the x component to set.
	* @param {number} y - The value for the y component to set.
	* @param {number} z - The value for the z component to set.
	* @param {number} w - The value for the w component to set.
	* @return {BufferAttribute} A reference to this instance.
	*/
	setXYZW(index, x, y, z, w) {
		index *= this.itemSize;
		if (this.normalized) {
			x = this._normalize(x);
			y = this._normalize(y);
			z = this._normalize(z);
			w = this._normalize(w);
		}
		this.array[index + 0] = x;
		this.array[index + 1] = y;
		this.array[index + 2] = z;
		this.array[index + 3] = w;
		return this;
	}
	/**
	* Sets the given callback function that is executed after the Renderer has transferred
	* the attribute array data to the GPU. Can be used to perform clean-up operations after
	* the upload when attribute data are not needed anymore on the CPU side.
	*
	* @param {Function} callback - The `onUpload()` callback.
	* @return {BufferAttribute} A reference to this instance.
	*/
	onUpload(callback) {
		this.onUploadCallback = callback;
		return this;
	}
	/**
	* Returns a new buffer attribute with copied values from this instance.
	*
	* @return {BufferAttribute} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.array, this.itemSize).copy(this);
	}
	/**
	* Serializes the buffer attribute into JSON.
	*
	* @return {Object} A JSON object representing the serialized buffer attribute.
	*/
	toJSON() {
		const data = {
			itemSize: this.itemSize,
			type: this.array.constructor.name,
			array: Array.from(this.array),
			normalized: this.normalized
		};
		data.name = this.name;
		data.usage = this.usage;
		data.gpuType = this.gpuType;
		return data;
	}
	/**
	* Frees the GPU-related resources allocated by this instance. Available only in {@link WebGPURenderer}.
	*/
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	/**
	* Denormalizes the value using cached normalization factor.
	*
	* @private
	*/
	_denormalize(value) {
		const scale = this._normalizationScale;
		return scale !== void 0 ? Math.max(value / scale, -1) : denormalize(value, this.array);
	}
	/**
	* Normalizes the value using cached normalization factor.
	*
	* @private
	*/
	_normalize(value) {
		const scale = this._normalizationScale;
		return scale !== void 0 ? Math.round(value * scale) : normalize(value, this.array);
	}
};
/**
* Convenient class that can be used when creating a `UInt16` buffer attribute with
* a plain `Array` instance.
*
* @augments BufferAttribute
*/
var Uint16BufferAttribute = class extends BufferAttribute {
	/**
	* Constructs a new buffer attribute.
	*
	* @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
	* @param {number} itemSize - The item size.
	* @param {boolean} [normalized=false] - Whether the data are normalized or not.
	*/
	constructor(array, itemSize, normalized) {
		super(new Uint16Array(array), itemSize, normalized);
	}
};
/**
* Convenient class that can be used when creating a `UInt32` buffer attribute with
* a plain `Array` instance.
*
* @augments BufferAttribute
*/
var Uint32BufferAttribute = class extends BufferAttribute {
	/**
	* Constructs a new buffer attribute.
	*
	* @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
	* @param {number} itemSize - The item size.
	* @param {boolean} [normalized=false] - Whether the data are normalized or not.
	*/
	constructor(array, itemSize, normalized) {
		super(new Uint32Array(array), itemSize, normalized);
	}
};
/**
* Convenient class that can be used when creating a `Float32` buffer attribute with
* a plain `Array` instance.
*
* @augments BufferAttribute
*/
var Float32BufferAttribute = class extends BufferAttribute {
	/**
	* Constructs a new buffer attribute.
	*
	* @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
	* @param {number} itemSize - The item size.
	* @param {boolean} [normalized=false] - Whether the data are normalized or not.
	*/
	constructor(array, itemSize, normalized) {
		super(new Float32Array(array), itemSize, normalized);
	}
};
const _box$3 = /*@__PURE__*/ new Box3();
const _v1$3 = /*@__PURE__*/ new Vector3();
const _v2$2 = /*@__PURE__*/ new Vector3();
/**
* An analytical 3D sphere defined by a center and radius. This class is mainly
* used as a Bounding Sphere for 3D objects.
*/
var Sphere = class {
	/**
	* Constructs a new sphere.
	*
	* @param {Vector3} [center=(0,0,0)] - The center of the sphere
	* @param {number} [radius=-1] - The radius of the sphere.
	*/
	constructor(center = new Vector3(), radius = -1) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isSphere = true;
		/**
		* The center of the sphere
		*
		* @type {Vector3}
		*/
		this.center = center;
		/**
		* The radius of the sphere.
		*
		* @type {number}
		*/
		this.radius = radius;
	}
	/**
	* Sets the sphere's components by copying the given values.
	*
	* @param {Vector3} center - The center.
	* @param {number} radius - The radius.
	* @return {Sphere} A reference to this sphere.
	*/
	set(center, radius) {
		this.center.copy(center);
		this.radius = radius;
		return this;
	}
	/**
	* Computes a bounding sphere for the given list of points.
	* If the optional center point is given, it is used as the sphere's
	* center. Otherwise, the center of the axis-aligned bounding box
	* encompassing the points is calculated. The radius is the distance
	* to the farthest point, so the result is not necessarily the minimal
	* bounding sphere.
	*
	* @param {Array<Vector3>} points - A list of points in 3D space.
	* @param {Vector3} [optionalCenter] - The center of the sphere.
	* @return {Sphere} A reference to this sphere.
	*/
	setFromPoints(points, optionalCenter) {
		const center = this.center;
		if (optionalCenter !== void 0) center.copy(optionalCenter);
		else _box$3.setFromPoints(points).getCenter(center);
		let maxRadiusSq = 0;
		for (let i = 0, il = points.length; i < il; i++) maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(points[i]));
		this.radius = Math.sqrt(maxRadiusSq);
		return this;
	}
	/**
	* Copies the values of the given sphere to this instance.
	*
	* @param {Sphere} sphere - The sphere to copy.
	* @return {Sphere} A reference to this sphere.
	*/
	copy(sphere) {
		this.center.copy(sphere.center);
		this.radius = sphere.radius;
		return this;
	}
	/**
	* Returns `true` if the sphere is empty (the radius set to a negative number).
	*
	* Spheres with a radius of `0` contain only their center point and are not
	* considered to be empty.
	*
	* @return {boolean} Whether this sphere is empty or not.
	*/
	isEmpty() {
		return this.radius < 0;
	}
	/**
	* Makes this sphere empty which means in encloses a zero space in 3D.
	*
	* @return {Sphere} A reference to this sphere.
	*/
	makeEmpty() {
		this.center.set(0, 0, 0);
		this.radius = -1;
		return this;
	}
	/**
	* Returns `true` if this sphere contains the given point inclusive of
	* the surface of the sphere.
	*
	* @param {Vector3} point - The point to check.
	* @return {boolean} Whether this sphere contains the given point or not.
	*/
	containsPoint(point) {
		return this.radius >= 0 && point.distanceToSquared(this.center) <= this.radius * this.radius;
	}
	/**
	* Returns the closest distance from the boundary of the sphere to the
	* given point. If the sphere contains the point, the distance will
	* be negative.
	*
	* @param {Vector3} point - The point to compute the distance to.
	* @return {number} The distance to the point.
	*/
	distanceToPoint(point) {
		return point.distanceTo(this.center) - this.radius;
	}
	/**
	* Returns `true` if this sphere intersects with the given one.
	*
	* @param {Sphere} sphere - The sphere to test.
	* @return {boolean} Whether this sphere intersects with the given one or not.
	*/
	intersectsSphere(sphere) {
		if (this.isEmpty() || sphere.isEmpty()) return false;
		const radiusSum = this.radius + sphere.radius;
		return sphere.center.distanceToSquared(this.center) <= radiusSum * radiusSum;
	}
	/**
	* Returns `true` if this sphere intersects with the given box.
	*
	* @param {Box3} box - The box to test.
	* @return {boolean} Whether this sphere intersects with the given box or not.
	*/
	intersectsBox(box) {
		return box.intersectsSphere(this);
	}
	/**
	* Returns `true` if this sphere intersects with the given plane.
	*
	* @param {Plane} plane - The plane to test.
	* @return {boolean} Whether this sphere intersects with the given plane or not.
	*/
	intersectsPlane(plane) {
		return Math.abs(plane.distanceToPoint(this.center)) <= this.radius;
	}
	/**
	* Clamps a point within the sphere. If the point is outside the sphere, it
	* will clamp it to the closest point on the edge of the sphere. Points
	* already inside the sphere will not be affected.
	*
	* @param {Vector3} point - The point to clamp.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The clamped point.
	*/
	clampPoint(point, target) {
		const deltaLengthSq = this.center.distanceToSquared(point);
		target.copy(point);
		if (deltaLengthSq > this.radius * this.radius) {
			target.sub(this.center).normalize();
			target.multiplyScalar(this.radius).add(this.center);
		}
		return target;
	}
	/**
	* Returns a bounding box that encloses this sphere.
	*
	* @param {Box3} target - The target box that is used to store the method's result.
	* @return {Box3} The bounding box that encloses this sphere.
	*/
	getBoundingBox(target) {
		if (this.isEmpty()) {
			target.makeEmpty();
			return target;
		}
		target.set(this.center, this.center);
		target.expandByScalar(this.radius);
		return target;
	}
	/**
	* Transforms this sphere with the given 4x4 transformation matrix.
	*
	* @param {Matrix4} matrix - The transformation matrix.
	* @return {Sphere} A reference to this sphere.
	*/
	applyMatrix4(matrix) {
		this.center.applyMatrix4(matrix);
		this.radius = this.radius * matrix.getMaxScaleOnAxis();
		return this;
	}
	/**
	* Translates the sphere's center by the given offset.
	*
	* @param {Vector3} offset - The offset.
	* @return {Sphere} A reference to this sphere.
	*/
	translate(offset) {
		this.center.add(offset);
		return this;
	}
	/**
	* Expands the boundaries of this sphere to include the given point.
	*
	* @param {Vector3} point - The point to include.
	* @return {Sphere} A reference to this sphere.
	*/
	expandByPoint(point) {
		if (this.isEmpty()) {
			this.center.copy(point);
			this.radius = 0;
			return this;
		}
		_v1$3.subVectors(point, this.center);
		const lengthSq = _v1$3.lengthSq();
		if (lengthSq > this.radius * this.radius) {
			const length = Math.sqrt(lengthSq);
			const delta = (length - this.radius) * .5;
			this.center.addScaledVector(_v1$3, delta / length);
			this.radius += delta;
		}
		return this;
	}
	/**
	* Expands this sphere to enclose both the original sphere and the given sphere.
	*
	* @param {Sphere} sphere - The sphere to include.
	* @return {Sphere} A reference to this sphere.
	*/
	union(sphere) {
		if (sphere.isEmpty()) return this;
		if (this.isEmpty()) {
			this.copy(sphere);
			return this;
		}
		if (this.center.equals(sphere.center) === true) this.radius = Math.max(this.radius, sphere.radius);
		else {
			_v2$2.subVectors(sphere.center, this.center).setLength(sphere.radius);
			this.expandByPoint(_v1$3.copy(sphere.center).add(_v2$2));
			this.expandByPoint(_v1$3.copy(sphere.center).sub(_v2$2));
		}
		return this;
	}
	/**
	* Returns `true` if this sphere is equal with the given one.
	*
	* @param {Sphere} sphere - The sphere to test for equality.
	* @return {boolean} Whether this bounding sphere is equal with the given one.
	*/
	equals(sphere) {
		return sphere.center.equals(this.center) && sphere.radius === this.radius;
	}
	/**
	* Returns a new sphere with copied values from this instance.
	*
	* @return {Sphere} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Returns a serialized structure of the bounding sphere.
	*
	* @return {Object} Serialized structure with fields representing the object state.
	*/
	toJSON() {
		return {
			radius: this.radius,
			center: this.center.toArray()
		};
	}
	/**
	* Sets this bounding sphere from the given serialized structure.
	*
	* @param {Object} json - The serialized json to set the sphere from.
	* @return {Sphere} A reference to this bounding sphere.
	*/
	fromJSON(json) {
		this.radius = json.radius;
		this.center.fromArray(json.center);
		return this;
	}
};
let _id$1 = 0;
const _m1 = /*@__PURE__*/ new Matrix4();
const _obj = /*@__PURE__*/ new Object3D();
const _offset = /*@__PURE__*/ new Vector3();
const _box$2 = /*@__PURE__*/ new Box3();
const _boxMorphTargets = /*@__PURE__*/ new Box3();
const _vector$9 = /*@__PURE__*/ new Vector3();
const _min = /*@__PURE__*/ new Vector3();
const _max = /*@__PURE__*/ new Vector3();
/**
* A representation of mesh, line, or point geometry. Includes vertex
* positions, face indices, normals, colors, UVs, and custom attributes
* within buffers, reducing the cost of passing all this data to the GPU.
*
* ```js
* const geometry = new THREE.BufferGeometry();
* // create a simple square shape. We duplicate the top left and bottom right
* // vertices because each vertex needs to appear once per triangle.
* const vertices = new Float32Array( [
* 	-1.0, -1.0,  1.0, // v0
* 	 1.0, -1.0,  1.0, // v1
* 	 1.0,  1.0,  1.0, // v2
*
* 	 1.0,  1.0,  1.0, // v3
* 	-1.0,  1.0,  1.0, // v4
* 	-1.0, -1.0,  1.0  // v5
* ] );
* // itemSize = 3 because there are 3 values (components) per vertex
* geometry.setAttribute( 'position', new THREE.BufferAttribute( vertices, 3 ) );
* const material = new THREE.MeshBasicMaterial( { color: 0xff0000 } );
* const mesh = new THREE.Mesh( geometry, material );
* ```
*
* @augments EventDispatcher
*/
var BufferGeometry = class BufferGeometry extends EventDispatcher {
	/**
	* Constructs a new geometry.
	*/
	constructor() {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isBufferGeometry = true;
		/**
		* The ID of the geometry.
		*
		* @name BufferGeometry#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _id$1++ });
		/**
		* The UUID of the geometry.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The name of the geometry.
		*
		* @type {string}
		*/
		this.name = "";
		this.type = "BufferGeometry";
		/**
		* Allows for vertices to be re-used across multiple triangles; this is
		* called using "indexed triangles". Each triangle is associated with the
		* indices of three vertices. This attribute therefore stores the index of
		* each vertex for each triangular face. If this attribute is not set, the
		* renderer assumes that each three contiguous positions represent a single triangle.
		*
		* @type {?BufferAttribute}
		* @default null
		*/
		this.index = null;
		/**
		* A (storage) buffer attribute which was generated with a compute shader and
		* now defines indirect draw calls.
		*
		* Can only be used with {@link WebGPURenderer} and a WebGPU backend.
		*
		* @type {?BufferAttribute}
		* @default null
		*/
		this.indirect = null;
		/**
		* The offset, in bytes, into the indirect drawing buffer where the value data begins. If an array is provided, multiple indirect draw calls will be made for each offset.
		*
		* Can only be used with {@link WebGPURenderer} and a WebGPU backend.
		*
		* @type {number|Array<number>}
		* @default 0
		*/
		this.indirectOffset = 0;
		/**
		* This dictionary has as id the name of the attribute to be set and as value
		* the buffer attribute to set it to. Rather than accessing this property directly,
		* use `setAttribute()` and `getAttribute()` to access attributes of this geometry.
		*
		* @type {Object<string,(BufferAttribute|InterleavedBufferAttribute)>}
		*/
		this.attributes = {};
		/**
		* This dictionary holds the morph targets of the geometry.
		*
		* Note: Once the geometry has been rendered, the morph attribute data cannot
		* be changed. You will have to call `dispose()`, and create a new geometry instance.
		*
		* @type {Object}
		*/
		this.morphAttributes = {};
		/**
		* Used to control the morph target behavior; when set to `true`, the morph
		* target data is treated as relative offsets, rather than as absolute
		* positions/normals.
		*
		* @type {boolean}
		* @default false
		*/
		this.morphTargetsRelative = false;
		/**
		* Split the geometry into groups, each of which will be rendered in a
		* separate draw call. This allows an array of materials to be used with the geometry.
		*
		* Use `addGroup()` and `clearGroups()` to edit groups, rather than modifying this array directly.
		*
		* Groups are only used when the 3D object has an array of materials. Groups should not overlap,
		* since overlapping ranges are rendered (and raycast) more than once. Vertices or indices that are
		* not part of any group are not rendered.
		*
		* @type {Array<Object>}
		*/
		this.groups = [];
		/**
		* Bounding box for the geometry which can be calculated with `computeBoundingBox()`.
		*
		* @type {?Box3}
		* @default null
		*/
		this.boundingBox = null;
		/**
		* Bounding sphere for the geometry which can be calculated with `computeBoundingSphere()`.
		*
		* @type {?Sphere}
		* @default null
		*/
		this.boundingSphere = null;
		/**
		* Determines the part of the geometry to render. This should not be set directly,
		* instead use `setDrawRange()`.
		*
		* @type {{start:number,count:number}}
		*/
		this.drawRange = {
			start: 0,
			count: 1e400
		};
		/**
		* An object that can be used to store custom data about the geometry.
		* It should not hold references to functions as these will not be cloned.
		*
		* @type {Object}
		*/
		this.userData = {};
		/**
		* `true` when the geometry has been transformed since construction
		* (e.g. via {@link BufferGeometry#applyMatrix4}). Only relevant for
		* geometry generators (subclasses that populate `parameters`): when set,
		* {@link BufferGeometry#toJSON} omits `parameters` since they no longer
		* describe the geometry.
		*
		* @private
		* @type {boolean}
		* @default false
		*/
		this._transformed = false;
	}
	/**
	* Returns the index of this geometry.
	*
	* @return {?BufferAttribute} The index. Returns `null` if no index is defined.
	*/
	getIndex() {
		return this.index;
	}
	/**
	* Sets the given index to this geometry.
	*
	* @param {Array<number>|BufferAttribute} index - The index to set.
	* @return {BufferGeometry} A reference to this instance.
	*/
	setIndex(index) {
		if (Array.isArray(index)) this.index = new (arrayNeedsUint32(index) ? Uint32BufferAttribute : Uint16BufferAttribute)(index, 1);
		else this.index = index;
		return this;
	}
	/**
	* Sets the given indirect attribute to this geometry.
	*
	* @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
	* @param {number|Array<number>} [indirectOffset=0] - The offset, in bytes, into the indirect drawing buffer where the value data begins. If an array is provided, multiple indirect draw calls will be made for each offset.
	* @return {BufferGeometry} A reference to this instance.
	*/
	setIndirect(indirect, indirectOffset = 0) {
		this.indirect = indirect;
		this.indirectOffset = indirectOffset;
		return this;
	}
	/**
	* Returns the indirect attribute of this geometry.
	*
	* @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
	*/
	getIndirect() {
		return this.indirect;
	}
	/**
	* Returns the buffer attribute for the given name.
	*
	* @param {string} name - The attribute name.
	* @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
	* Returns `undefined` if no attribute has been found.
	*/
	getAttribute(name) {
		return this.attributes[name];
	}
	/**
	* Sets the given attribute for the given name.
	*
	* @param {string} name - The attribute name.
	* @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
	* @return {BufferGeometry} A reference to this instance.
	*/
	setAttribute(name, attribute) {
		this.attributes[name] = attribute;
		return this;
	}
	/**
	* Deletes the attribute for the given name.
	*
	* @param {string} name - The attribute name to delete.
	* @return {BufferGeometry} A reference to this instance.
	*/
	deleteAttribute(name) {
		delete this.attributes[name];
		return this;
	}
	/**
	* Returns `true` if this geometry has an attribute for the given name.
	*
	* @param {string} name - The attribute name.
	* @return {boolean} Whether this geometry has an attribute for the given name or not.
	*/
	hasAttribute(name) {
		return this.attributes[name] !== void 0;
	}
	/**
	* Adds a group to this geometry.
	*
	* @param {number} start - The first element in this draw call. That is the first
	* vertex for non-indexed geometry, otherwise the offset (in indices) into the index buffer.
	* @param {number} count - Specifies how many vertices (or indices) are part of this group.
	* @param {number} [materialIndex=0] - The material array index to use.
	*/
	addGroup(start, count, materialIndex = 0) {
		this.groups.push({
			start,
			count,
			materialIndex
		});
	}
	/**
	* Clears all groups.
	*/
	clearGroups() {
		this.groups = [];
	}
	/**
	* Sets the draw range for this geometry.
	*
	* @param {number} start - The first vertex for non-indexed geometry, otherwise the offset (in indices) into the index buffer.
	* @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
	* For indexed BufferGeometry, `count` is the number of indices to render.
	*/
	setDrawRange(start, count) {
		this.drawRange.start = start;
		this.drawRange.count = count;
	}
	/**
	* Applies the given 4x4 transformation matrix to the geometry.
	*
	* @param {Matrix4} matrix - The matrix to apply.
	* @return {BufferGeometry} A reference to this instance.
	*/
	applyMatrix4(matrix) {
		const position = this.attributes.position;
		if (position !== void 0) {
			position.applyMatrix4(matrix);
			position.needsUpdate = true;
		}
		const normal = this.attributes.normal;
		if (normal !== void 0) {
			const normalMatrix = new Matrix3().getNormalMatrix(matrix);
			normal.applyNormalMatrix(normalMatrix);
			normal.needsUpdate = true;
		}
		const tangent = this.attributes.tangent;
		if (tangent !== void 0) {
			tangent.transformDirection(matrix);
			tangent.needsUpdate = true;
		}
		if (this.boundingBox !== null) this.computeBoundingBox();
		if (this.boundingSphere !== null) this.computeBoundingSphere();
		this._transformed = true;
		return this;
	}
	/**
	* Applies the rotation represented by the Quaternion to the geometry.
	*
	* @param {Quaternion} q - The Quaternion to apply.
	* @return {BufferGeometry} A reference to this instance.
	*/
	applyQuaternion(q) {
		_m1.makeRotationFromQuaternion(q);
		this.applyMatrix4(_m1);
		return this;
	}
	/**
	* Rotates the geometry about the X axis. This is typically done as a one time
	* operation, and not during a loop. Use {@link Object3D#rotation} for typical
	* real-time mesh rotation.
	*
	* @param {number} angle - The angle in radians.
	* @return {BufferGeometry} A reference to this instance.
	*/
	rotateX(angle) {
		_m1.makeRotationX(angle);
		this.applyMatrix4(_m1);
		return this;
	}
	/**
	* Rotates the geometry about the Y axis. This is typically done as a one time
	* operation, and not during a loop. Use {@link Object3D#rotation} for typical
	* real-time mesh rotation.
	*
	* @param {number} angle - The angle in radians.
	* @return {BufferGeometry} A reference to this instance.
	*/
	rotateY(angle) {
		_m1.makeRotationY(angle);
		this.applyMatrix4(_m1);
		return this;
	}
	/**
	* Rotates the geometry about the Z axis. This is typically done as a one time
	* operation, and not during a loop. Use {@link Object3D#rotation} for typical
	* real-time mesh rotation.
	*
	* @param {number} angle - The angle in radians.
	* @return {BufferGeometry} A reference to this instance.
	*/
	rotateZ(angle) {
		_m1.makeRotationZ(angle);
		this.applyMatrix4(_m1);
		return this;
	}
	/**
	* Translates the geometry. This is typically done as a one time
	* operation, and not during a loop. Use {@link Object3D#position} for typical
	* real-time mesh translation.
	*
	* @param {number} x - The x offset.
	* @param {number} y - The y offset.
	* @param {number} z - The z offset.
	* @return {BufferGeometry} A reference to this instance.
	*/
	translate(x, y, z) {
		_m1.makeTranslation(x, y, z);
		this.applyMatrix4(_m1);
		return this;
	}
	/**
	* Scales the geometry. This is typically done as a one time
	* operation, and not during a loop. Use {@link Object3D#scale} for typical
	* real-time mesh scaling.
	*
	* @param {number} x - The x scale.
	* @param {number} y - The y scale.
	* @param {number} z - The z scale.
	* @return {BufferGeometry} A reference to this instance.
	*/
	scale(x, y, z) {
		_m1.makeScale(x, y, z);
		this.applyMatrix4(_m1);
		return this;
	}
	/**
	* Rotates the geometry to face a point in 3D space. This is typically done as a one time
	* operation, and not during a loop. Use {@link Object3D#lookAt} for typical
	* real-time mesh rotation.
	*
	* @param {Vector3} vector - The target point.
	* @return {BufferGeometry} A reference to this instance.
	*/
	lookAt(vector) {
		_obj.lookAt(vector);
		_obj.updateMatrix();
		this.applyMatrix4(_obj.matrix);
		return this;
	}
	/**
	* Center the geometry based on its bounding box.
	*
	* @return {BufferGeometry} A reference to this instance.
	*/
	center() {
		this.computeBoundingBox();
		this.boundingBox.getCenter(_offset).negate();
		this.translate(_offset.x, _offset.y, _offset.z);
		return this;
	}
	/**
	* Defines a geometry by creating a `position` attribute based on the given array of points. The array
	* can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
	* set to `0`.
	*
	* If the method is used with an existing `position` attribute, the vertex data are overwritten with the
	* data from the array. The length of the array must match the vertex count.
	*
	* @param {Array<Vector2>|Array<Vector3>} points - The points.
	* @return {BufferGeometry} A reference to this instance.
	*/
	setFromPoints(points) {
		const positionAttribute = this.getAttribute("position");
		if (positionAttribute === void 0) {
			const position = [];
			for (let i = 0, l = points.length; i < l; i++) {
				const point = points[i];
				position.push(point.x, point.y, point.z || 0);
			}
			this.setAttribute("position", new Float32BufferAttribute(position, 3));
		} else {
			const l = Math.min(points.length, positionAttribute.count);
			for (let i = 0; i < l; i++) {
				const point = points[i];
				positionAttribute.setXYZ(i, point.x, point.y, point.z || 0);
			}
			if (points.length > positionAttribute.count) warn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");
			positionAttribute.needsUpdate = true;
		}
		return this;
	}
	/**
	* Computes the bounding box of the geometry, and updates the `boundingBox` member.
	* The bounding box is not computed by the engine; it must be computed by your app.
	* You may need to recompute the bounding box if the geometry vertices are modified.
	*/
	computeBoundingBox() {
		if (this.boundingBox === null) this.boundingBox = new Box3();
		const position = this.attributes.position;
		const morphAttributesPosition = this.morphAttributes.position;
		if (position && position.isGLBufferAttribute) {
			error("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this);
			this.boundingBox.set(new Vector3(-1e400, -1e400, -1e400), new Vector3(1e400, 1e400, 1e400));
			return;
		}
		if (position !== void 0) {
			this.boundingBox.setFromBufferAttribute(position);
			if (morphAttributesPosition) for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
				const morphAttribute = morphAttributesPosition[i];
				_box$2.setFromBufferAttribute(morphAttribute);
				if (this.morphTargetsRelative) {
					_min.addVectors(this.boundingBox.min, _box$2.min);
					_max.addVectors(this.boundingBox.max, _box$2.max);
					this.boundingBox.expandByPoint(_min);
					this.boundingBox.expandByPoint(_max);
				} else {
					this.boundingBox.expandByPoint(_box$2.min);
					this.boundingBox.expandByPoint(_box$2.max);
				}
			}
		} else this.boundingBox.makeEmpty();
		if (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) error("BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The \"position\" attribute is likely to have NaN values.", this);
	}
	/**
	* Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
	* The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
	* You may need to recompute the bounding sphere if the geometry vertices are modified.
	*/
	computeBoundingSphere() {
		if (this.boundingSphere === null) this.boundingSphere = new Sphere();
		const position = this.attributes.position;
		const morphAttributesPosition = this.morphAttributes.position;
		if (position && position.isGLBufferAttribute) {
			error("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this);
			this.boundingSphere.set(new Vector3(), 1e400);
			return;
		}
		if (position) {
			const center = this.boundingSphere.center;
			_box$2.setFromBufferAttribute(position);
			if (morphAttributesPosition) for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
				const morphAttribute = morphAttributesPosition[i];
				_boxMorphTargets.setFromBufferAttribute(morphAttribute);
				if (this.morphTargetsRelative) {
					_min.addVectors(_box$2.min, _boxMorphTargets.min);
					_max.addVectors(_box$2.max, _boxMorphTargets.max);
					_box$2.expandByPoint(_min);
					_box$2.expandByPoint(_max);
				} else {
					_box$2.expandByPoint(_boxMorphTargets.min);
					_box$2.expandByPoint(_boxMorphTargets.max);
				}
			}
			_box$2.getCenter(center);
			let maxRadiusSq = 0;
			for (let i = 0, il = position.count; i < il; i++) {
				_vector$9.fromBufferAttribute(position, i);
				maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(_vector$9));
			}
			if (morphAttributesPosition) for (let i = 0, il = morphAttributesPosition.length; i < il; i++) {
				const morphAttribute = morphAttributesPosition[i];
				const morphTargetsRelative = this.morphTargetsRelative;
				for (let j = 0, jl = morphAttribute.count; j < jl; j++) {
					_vector$9.fromBufferAttribute(morphAttribute, j);
					if (morphTargetsRelative) {
						_offset.fromBufferAttribute(position, j);
						_vector$9.add(_offset);
					}
					maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(_vector$9));
				}
			}
			this.boundingSphere.radius = Math.sqrt(maxRadiusSq);
			if (isNaN(this.boundingSphere.radius)) error("BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	/**
	* Calculates and adds a tangent attribute to this geometry.
	*
	* The computation is only supported for indexed geometries and if position, normal, and uv attributes
	* are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
	* {@link module:BufferGeometryUtils~computeMikkTSpaceTangents | BufferGeometryUtils.computeMikkTSpaceTangents()} instead.
	*/
	computeTangents() {
		const index = this.index;
		const attributes = this.attributes;
		if (index === null || attributes.position === void 0 || attributes.normal === void 0 || attributes.uv === void 0) {
			error("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
			return;
		}
		const positionAttribute = attributes.position;
		const normalAttribute = attributes.normal;
		const uvAttribute = attributes.uv;
		let tangentAttribute = this.getAttribute("tangent");
		if (tangentAttribute === void 0 || tangentAttribute.count !== positionAttribute.count) {
			tangentAttribute = new BufferAttribute(new Float32Array(4 * positionAttribute.count), 4);
			this.setAttribute("tangent", tangentAttribute);
		}
		const tan1 = [], tan2 = [];
		const used = new Uint8Array(positionAttribute.count);
		for (let i = 0; i < positionAttribute.count; i++) {
			tan1[i] = new Vector3();
			tan2[i] = new Vector3();
		}
		const vA = new Vector3(), vB = new Vector3(), vC = new Vector3(), uvA = new Vector2(), uvB = new Vector2(), uvC = new Vector2(), sdir = new Vector3(), tdir = new Vector3();
		function handleTriangle(a, b, c) {
			used[a] = used[b] = used[c] = 1;
			vA.fromBufferAttribute(positionAttribute, a);
			vB.fromBufferAttribute(positionAttribute, b);
			vC.fromBufferAttribute(positionAttribute, c);
			uvA.fromBufferAttribute(uvAttribute, a);
			uvB.fromBufferAttribute(uvAttribute, b);
			uvC.fromBufferAttribute(uvAttribute, c);
			vB.sub(vA);
			vC.sub(vA);
			uvB.sub(uvA);
			uvC.sub(uvA);
			const r = 1 / (uvB.x * uvC.y - uvC.x * uvB.y);
			if (!isFinite(r)) return;
			sdir.copy(vB).multiplyScalar(uvC.y).addScaledVector(vC, -uvB.y).multiplyScalar(r);
			tdir.copy(vC).multiplyScalar(uvB.x).addScaledVector(vB, -uvC.x).multiplyScalar(r);
			tan1[a].add(sdir);
			tan1[b].add(sdir);
			tan1[c].add(sdir);
			tan2[a].add(tdir);
			tan2[b].add(tdir);
			tan2[c].add(tdir);
		}
		let groups = this.groups;
		if (groups.length === 0) groups = [{
			start: 0,
			count: index.count
		}];
		for (let i = 0, il = groups.length; i < il; ++i) {
			const group = groups[i];
			const start = group.start;
			const count = group.count;
			for (let j = start, jl = Math.min(index.count, start + count); j < jl; j += 3) handleTriangle(index.getX(j + 0), index.getX(j + 1), index.getX(j + 2));
		}
		const tmp = new Vector3(), tmp2 = new Vector3();
		const n = new Vector3(), n2 = new Vector3();
		function handleVertex(v) {
			n.fromBufferAttribute(normalAttribute, v);
			n2.copy(n);
			const t = tan1[v];
			tmp.copy(t);
			tmp.sub(n.multiplyScalar(n.dot(t))).normalize();
			if (tmp.lengthSq() === 0) {
				if (Math.abs(n2.x) < .9) tmp.set(1, 0, 0);
				else tmp.set(0, 1, 0);
				tmp.crossVectors(n2, tmp).normalize();
			}
			tmp2.crossVectors(n2, t);
			const w = tmp2.dot(tan2[v]) < 0 ? -1 : 1;
			tangentAttribute.setXYZW(v, tmp.x, tmp.y, tmp.z, w);
		}
		for (let i = 0, il = positionAttribute.count; i < il; ++i) if (used[i]) handleVertex(i);
		this._transformed = true;
	}
	/**
	* Computes vertex normals for the given vertex data. For indexed geometries, the method sets
	* each vertex normal to be the average of the face normals of the faces that share that vertex.
	* For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
	* to be the same as the face normal.
	*/
	computeVertexNormals() {
		const index = this.index;
		const positionAttribute = this.getAttribute("position");
		if (positionAttribute !== void 0) {
			let normalAttribute = this.getAttribute("normal");
			if (normalAttribute === void 0 || normalAttribute.count !== positionAttribute.count) {
				normalAttribute = new BufferAttribute(new Float32Array(positionAttribute.count * 3), 3);
				this.setAttribute("normal", normalAttribute);
			} else for (let i = 0, il = normalAttribute.count; i < il; i++) normalAttribute.setXYZ(i, 0, 0, 0);
			const pA = new Vector3(), pB = new Vector3(), pC = new Vector3();
			const nA = new Vector3(), nB = new Vector3(), nC = new Vector3();
			const cb = new Vector3(), ab = new Vector3();
			if (index) for (let i = 0, il = index.count; i < il; i += 3) {
				const vA = index.getX(i + 0);
				const vB = index.getX(i + 1);
				const vC = index.getX(i + 2);
				pA.fromBufferAttribute(positionAttribute, vA);
				pB.fromBufferAttribute(positionAttribute, vB);
				pC.fromBufferAttribute(positionAttribute, vC);
				cb.subVectors(pC, pB);
				ab.subVectors(pA, pB);
				cb.cross(ab);
				nA.fromBufferAttribute(normalAttribute, vA);
				nB.fromBufferAttribute(normalAttribute, vB);
				nC.fromBufferAttribute(normalAttribute, vC);
				nA.add(cb);
				nB.add(cb);
				nC.add(cb);
				normalAttribute.setXYZ(vA, nA.x, nA.y, nA.z);
				normalAttribute.setXYZ(vB, nB.x, nB.y, nB.z);
				normalAttribute.setXYZ(vC, nC.x, nC.y, nC.z);
			}
			else for (let i = 0, il = positionAttribute.count; i < il; i += 3) {
				pA.fromBufferAttribute(positionAttribute, i + 0);
				pB.fromBufferAttribute(positionAttribute, i + 1);
				pC.fromBufferAttribute(positionAttribute, i + 2);
				cb.subVectors(pC, pB);
				ab.subVectors(pA, pB);
				cb.cross(ab);
				normalAttribute.setXYZ(i + 0, cb.x, cb.y, cb.z);
				normalAttribute.setXYZ(i + 1, cb.x, cb.y, cb.z);
				normalAttribute.setXYZ(i + 2, cb.x, cb.y, cb.z);
			}
			this.normalizeNormals();
			normalAttribute.needsUpdate = true;
		}
	}
	/**
	* Ensures every normal vector in a geometry will have a magnitude of `1`. This will
	* correct lighting on the geometry surfaces.
	*/
	normalizeNormals() {
		const normals = this.attributes.normal;
		for (let i = 0, il = normals.count; i < il; i++) {
			_vector$9.fromBufferAttribute(normals, i);
			_vector$9.normalize();
			normals.setXYZ(i, _vector$9.x, _vector$9.y, _vector$9.z);
		}
	}
	/**
	* Return a new non-index version of this indexed geometry. If the geometry
	* is already non-indexed, the method is a NOOP and returns this instance.
	*
	* @return {BufferGeometry} The non-indexed version of this indexed geometry.
	*/
	toNonIndexed() {
		function convertBufferAttribute(attribute, indices) {
			const array = attribute.array;
			const itemSize = attribute.itemSize;
			const normalized = attribute.normalized;
			const array2 = new array.constructor(indices.length * itemSize);
			let index = 0, index2 = 0;
			for (let i = 0, l = indices.length; i < l; i++) {
				if (attribute.isInterleavedBufferAttribute) index = indices[i] * attribute.data.stride + attribute.offset;
				else index = indices[i] * itemSize;
				for (let j = 0; j < itemSize; j++) array2[index2++] = array[index++];
			}
			return new BufferAttribute(array2, itemSize, normalized);
		}
		if (this.index === null) {
			warn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.");
			return this;
		}
		const geometry2 = new BufferGeometry();
		const indices = this.index.array;
		const attributes = this.attributes;
		for (const name in attributes) {
			const newAttribute = convertBufferAttribute(attributes[name], indices);
			geometry2.setAttribute(name, newAttribute);
		}
		const morphAttributes = this.morphAttributes;
		for (const name in morphAttributes) {
			const morphArray = [];
			const morphAttribute = morphAttributes[name];
			for (let i = 0, il = morphAttribute.length; i < il; i++) {
				const newAttribute = convertBufferAttribute(morphAttribute[i], indices);
				morphArray.push(newAttribute);
			}
			geometry2.morphAttributes[name] = morphArray;
		}
		geometry2.morphTargetsRelative = this.morphTargetsRelative;
		const groups = this.groups;
		for (let i = 0, l = groups.length; i < l; i++) {
			const group = groups[i];
			geometry2.addGroup(group.start, group.count, group.materialIndex);
		}
		return geometry2;
	}
	/**
	* Serializes the geometry into JSON.
	*
	* @return {Object} A JSON object representing the serialized geometry.
	*/
	toJSON() {
		const data = { metadata: {
			version: 4.7,
			type: "BufferGeometry",
			generator: "BufferGeometry.toJSON"
		} };
		data.uuid = this.uuid;
		data.type = this.parameters !== void 0 && this._transformed === true ? "BufferGeometry" : this.type;
		data.name = this.name;
		if (Object.keys(this.userData).length > 0) data.userData = this.userData;
		if (this.parameters !== void 0 && this._transformed !== true) {
			const parameters = this.parameters;
			for (const key in parameters) if (parameters[key] !== void 0) data[key] = parameters[key];
			return data;
		}
		data.data = { attributes: {} };
		const index = this.index;
		if (index !== null) data.data.index = {
			type: index.array.constructor.name,
			array: Array.prototype.slice.call(index.array)
		};
		const attributes = this.attributes;
		for (const key in attributes) {
			const attribute = attributes[key];
			data.data.attributes[key] = attribute.toJSON(data.data);
		}
		const morphAttributes = {};
		let hasMorphAttributes = false;
		for (const key in this.morphAttributes) {
			const attributeArray = this.morphAttributes[key];
			const array = [];
			for (let i = 0, il = attributeArray.length; i < il; i++) {
				const attribute = attributeArray[i];
				array.push(attribute.toJSON(data.data));
			}
			if (array.length > 0) {
				morphAttributes[key] = array;
				hasMorphAttributes = true;
			}
		}
		if (hasMorphAttributes) {
			data.data.morphAttributes = morphAttributes;
			data.data.morphTargetsRelative = this.morphTargetsRelative;
		}
		const groups = this.groups;
		if (groups.length > 0) data.data.groups = JSON.parse(JSON.stringify(groups));
		const boundingSphere = this.boundingSphere;
		if (boundingSphere !== null) data.data.boundingSphere = boundingSphere.toJSON();
		return data;
	}
	/**
	* Returns a new geometry with copied values from this instance.
	*
	* @return {BufferGeometry} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Copies the values of the given geometry to this instance.
	*
	* @param {BufferGeometry} source - The geometry to copy.
	* @return {BufferGeometry} A reference to this instance.
	*/
	copy(source) {
		this.index = null;
		this.attributes = {};
		this.morphAttributes = {};
		this.groups = [];
		this.boundingBox = null;
		this.boundingSphere = null;
		const data = {};
		this.name = source.name;
		const index = source.index;
		if (index !== null) this.setIndex(index.clone());
		const attributes = source.attributes;
		for (const name in attributes) {
			const attribute = attributes[name];
			this.setAttribute(name, attribute.clone(data));
		}
		const morphAttributes = source.morphAttributes;
		for (const name in morphAttributes) {
			const array = [];
			const morphAttribute = morphAttributes[name];
			for (let i = 0, l = morphAttribute.length; i < l; i++) array.push(morphAttribute[i].clone(data));
			this.morphAttributes[name] = array;
		}
		this.morphTargetsRelative = source.morphTargetsRelative;
		const groups = source.groups;
		for (let i = 0, l = groups.length; i < l; i++) {
			const group = groups[i];
			this.addGroup(group.start, group.count, group.materialIndex);
		}
		const boundingBox = source.boundingBox;
		if (boundingBox !== null) this.boundingBox = boundingBox.clone();
		const boundingSphere = source.boundingSphere;
		if (boundingSphere !== null) this.boundingSphere = boundingSphere.clone();
		this.drawRange.start = source.drawRange.start;
		this.drawRange.count = source.drawRange.count;
		this.userData = source.userData;
		this._transformed = source._transformed;
		return this;
	}
	/**
	* Frees the GPU-related resources allocated by this instance. Call this
	* method whenever this instance is no longer used in your app.
	*
	* @fires BufferGeometry#dispose
	*/
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
const _vector1 = /*@__PURE__*/ new Vector3();
const _vector2 = /*@__PURE__*/ new Vector3();
const _normalMatrix = /*@__PURE__*/ new Matrix3();
/**
* A two dimensional surface that extends infinitely in 3D space, represented
* in [Hessian normal form](https://mathworld.wolfram.com/HessianNormalForm.html)
* by a unit length normal vector and a constant.
*/
var Plane = class {
	/**
	* Constructs a new plane.
	*
	* @param {Vector3} [normal=(1,0,0)] - A unit length vector defining the normal of the plane.
	* @param {number} [constant=0] - The signed distance from the plane to the origin.
	*/
	constructor(normal = new Vector3(1, 0, 0), constant = 0) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isPlane = true;
		/**
		* A unit length vector defining the normal of the plane.
		*
		* @type {Vector3}
		*/
		this.normal = normal;
		/**
		* The signed distance from the plane to the origin. The plane is the set of
		* points `p` for which `normal.dot( p ) + constant = 0`, so the point on the
		* plane closest to the origin is `normal * - constant`.
		*
		* @type {number}
		* @default 0
		*/
		this.constant = constant;
	}
	/**
	* Sets the plane components by copying the given values.
	*
	* @param {Vector3} normal - The normal.
	* @param {number} constant - The constant.
	* @return {Plane} A reference to this plane.
	*/
	set(normal, constant) {
		this.normal.copy(normal);
		this.constant = constant;
		return this;
	}
	/**
	* Sets the plane components by defining `x`, `y`, `z` as the
	* plane normal and `w` as the constant.
	*
	* @param {number} x - The value for the normal's x component.
	* @param {number} y - The value for the normal's y component.
	* @param {number} z - The value for the normal's z component.
	* @param {number} w - The constant value.
	* @return {Plane} A reference to this plane.
	*/
	setComponents(x, y, z, w) {
		this.normal.set(x, y, z);
		this.constant = w;
		return this;
	}
	/**
	* Sets the plane from the given normal and coplanar point (that is a point
	* that lies onto the plane).
	*
	* @param {Vector3} normal - The normal.
	* @param {Vector3} point - A coplanar point.
	* @return {Plane} A reference to this plane.
	*/
	setFromNormalAndCoplanarPoint(normal, point) {
		this.normal.copy(normal);
		this.constant = -point.dot(this.normal);
		return this;
	}
	/**
	* Sets the plane from three coplanar points. The winding order is
	* assumed to be counter-clockwise, and determines the direction of
	* the plane normal.
	*
	* @param {Vector3} a - The first coplanar point.
	* @param {Vector3} b - The second coplanar point.
	* @param {Vector3} c - The third coplanar point.
	* @return {Plane} A reference to this plane.
	*/
	setFromCoplanarPoints(a, b, c) {
		const normal = _vector1.subVectors(c, b).cross(_vector2.subVectors(a, b)).normalize();
		this.setFromNormalAndCoplanarPoint(normal, a);
		return this;
	}
	/**
	* Copies the values of the given plane to this instance.
	*
	* @param {Plane} plane - The plane to copy.
	* @return {Plane} A reference to this plane.
	*/
	copy(plane) {
		this.normal.copy(plane.normal);
		this.constant = plane.constant;
		return this;
	}
	/**
	* Normalizes the plane normal and adjusts the constant accordingly.
	*
	* @return {Plane} A reference to this plane.
	*/
	normalize() {
		const inverseNormalLength = 1 / this.normal.length();
		this.normal.multiplyScalar(inverseNormalLength);
		this.constant *= inverseNormalLength;
		return this;
	}
	/**
	* Negates both the plane normal and the constant.
	*
	* @return {Plane} A reference to this plane.
	*/
	negate() {
		this.constant *= -1;
		this.normal.negate();
		return this;
	}
	/**
	* Returns the signed distance from the given point to this plane. The distance is
	* positive if the point lies on the side of the plane the normal points to.
	*
	* @param {Vector3} point - The point to compute the distance for.
	* @return {number} The signed distance.
	*/
	distanceToPoint(point) {
		return this.normal.dot(point) + this.constant;
	}
	/**
	* Returns the signed distance from the given sphere to this plane.
	*
	* @param {Sphere} sphere - The sphere to compute the distance for.
	* @return {number} The signed distance.
	*/
	distanceToSphere(sphere) {
		return this.distanceToPoint(sphere.center) - sphere.radius;
	}
	/**
	* Projects a the given point onto the plane.
	*
	* @param {Vector3} point - The point to project.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The projected point on the plane.
	*/
	projectPoint(point, target) {
		return target.copy(point).addScaledVector(this.normal, -this.distanceToPoint(point));
	}
	/**
	* Returns the intersection point of the passed line and the plane. Returns
	* `null` if the line does not intersect. Returns the line's starting point if
	* the line is coplanar with the plane.
	*
	* @param {Line3} line - The line to compute the intersection for.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @param {boolean} [clampToLine=true] - Whether to clamp the intersection to the line segment.
	* @return {?Vector3} The intersection point. Returns `null` if no intersection is detected.
	*/
	intersectLine(line, target, clampToLine = true) {
		const direction = line.delta(_vector1);
		const denominator = this.normal.dot(direction);
		if (denominator === 0) {
			if (this.distanceToPoint(line.start) === 0) return target.copy(line.start);
			return null;
		}
		const t = -(line.start.dot(this.normal) + this.constant) / denominator;
		if (clampToLine === true && (t < 0 || t > 1)) return null;
		return target.copy(line.start).addScaledVector(direction, t);
	}
	/**
	* Returns `true` if the given line segment intersects with (passes through) the plane.
	*
	* @param {Line3} line - The line to test.
	* @return {boolean} Whether the given line segment intersects with the plane or not.
	*/
	intersectsLine(line) {
		const startSign = this.distanceToPoint(line.start);
		const endSign = this.distanceToPoint(line.end);
		return startSign < 0 && endSign > 0 || endSign < 0 && startSign > 0;
	}
	/**
	* Returns `true` if the given bounding box intersects with the plane.
	*
	* @param {Box3} box - The bounding box to test.
	* @return {boolean} Whether the given bounding box intersects with the plane or not.
	*/
	intersectsBox(box) {
		return box.intersectsPlane(this);
	}
	/**
	* Returns `true` if the given bounding sphere intersects with the plane.
	*
	* @param {Sphere} sphere - The bounding sphere to test.
	* @return {boolean} Whether the given bounding sphere intersects with the plane or not.
	*/
	intersectsSphere(sphere) {
		return sphere.intersectsPlane(this);
	}
	/**
	* Returns a coplanar vector to the plane, by calculating the
	* projection of the normal at the origin onto the plane.
	*
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The coplanar point.
	*/
	coplanarPoint(target) {
		return target.copy(this.normal).multiplyScalar(-this.constant);
	}
	/**
	* Apply a 4x4 matrix to the plane. The matrix must be an affine, homogeneous transform.
	*
	* The optional normal matrix can be pre-computed like so:
	* ```js
	* const optionalNormalMatrix = new THREE.Matrix3().getNormalMatrix( matrix );
	* ```
	*
	* @param {Matrix4} matrix - The transformation matrix.
	* @param {Matrix3} [optionalNormalMatrix] - A pre-computed normal matrix.
	* @return {Plane} A reference to this plane.
	*/
	applyMatrix4(matrix, optionalNormalMatrix) {
		const normalMatrix = optionalNormalMatrix || _normalMatrix.getNormalMatrix(matrix);
		const referencePoint = this.coplanarPoint(_vector1).applyMatrix4(matrix);
		const normal = this.normal.applyMatrix3(normalMatrix).normalize();
		this.constant = -referencePoint.dot(normal);
		return this;
	}
	/**
	* Translates the plane by the distance defined by the given offset vector.
	* Note that this only affects the plane constant and will not affect the normal vector.
	*
	* @param {Vector3} offset - The offset vector.
	* @return {Plane} A reference to this plane.
	*/
	translate(offset) {
		this.constant -= offset.dot(this.normal);
		return this;
	}
	/**
	* Returns `true` if this plane is equal with the given one.
	*
	* @param {Plane} plane - The plane to test for equality.
	* @return {boolean} Whether this plane is equal with the given one.
	*/
	equals(plane) {
		return plane.normal.equals(this.normal) && plane.constant === this.constant;
	}
	/**
	* Returns a new plane with copied values from this instance.
	*
	* @return {Plane} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Returns a serialized structure of the plane.
	*
	* @return {Object} Serialized structure with fields representing the object state.
	*/
	toJSON() {
		return {
			normal: this.normal.toArray(),
			constant: this.constant
		};
	}
	/**
	* Sets the plane properties from the given JSON.
	*
	* @param {Object} json - The serialized json to set the plane from.
	* @return {Plane} A reference to this plane.
	*/
	fromJSON(json) {
		this.normal.fromArray(json.normal);
		this.constant = json.constant;
		return this;
	}
};
let _materialId = 0;
/**
* Abstract base class for materials.
*
* Materials define the appearance of renderable 3D objects.
*
* @abstract
* @augments EventDispatcher
*/
var Material = class extends EventDispatcher {
	/**
	* Constructs a new material.
	*/
	constructor() {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isMaterial = true;
		/**
		* The ID of the material.
		*
		* @name Material#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _materialId++ });
		/**
		* The UUID of the material.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The name of the material.
		*
		* @type {string}
		*/
		this.name = "";
		/**
		* The type property is used for detecting the object type
		* in context of serialization/deserialization.
		*
		* @type {string}
		* @readonly
		*/
		this.type = "Material";
		/**
		* Defines the blending type of the material.
		*
		* It must be set to `CustomBlending` if custom blending properties like
		* {@link Material#blendSrc}, {@link Material#blendDst} or {@link Material#blendEquation}
		* should have any effect.
		*
		* `SubtractiveBlending` and `MultiplyBlending` require {@link Material#premultipliedAlpha}
		* to be `true`.
		*
		* @type {(NoBlending|NormalBlending|AdditiveBlending|SubtractiveBlending|MultiplyBlending|CustomBlending)}
		* @default NormalBlending
		*/
		this.blending = 1;
		/**
		* Defines which side of faces will be rendered - front, back or both.
		*
		* @type {(FrontSide|BackSide|DoubleSide)}
		* @default FrontSide
		*/
		this.side = 0;
		/**
		* If set to `true`, vertex colors should be used.
		*
		* The engine supports RGB and RGBA vertex colors depending on whether a three (RGB) or
		* four (RGBA) component color buffer attribute is used.
		*
		* @type {boolean}
		* @default false
		*/
		this.vertexColors = false;
		/**
		* Defines how transparent the material is.
		* A value of `0.0` indicates fully transparent, `1.0` is fully opaque.
		*
		* If the {@link Material#transparent} is not set to `true`,
		* the material will remain fully opaque and this value will only affect its color.
		*
		* @type {number}
		* @default 1
		*/
		this.opacity = 1;
		/**
		* Defines whether this material is transparent. This has an effect on
		* rendering as transparent objects need special treatment and are rendered
		* after non-transparent objects.
		*
		* When set to true, the extent to which the material is transparent is
		* controlled by {@link Material#opacity}.
		*
		* @type {boolean}
		* @default false
		*/
		this.transparent = false;
		/**
		* Enables alpha hashed transparency, an alternative to {@link Material#transparent} or
		* {@link Material#alphaTest}. The material will not be rendered if opacity is lower than
		* a random threshold. Randomization introduces some grain or noise, but approximates alpha
		* blending without the associated problems of sorting. Using TAA can reduce the resulting noise.
		*
		* @type {boolean}
		* @default false
		*/
		this.alphaHash = false;
		/**
		* Defines the blending source factor.
		*
		* @type {(ZeroFactor|OneFactor|SrcColorFactor|OneMinusSrcColorFactor|SrcAlphaFactor|OneMinusSrcAlphaFactor|DstAlphaFactor|OneMinusDstAlphaFactor|DstColorFactor|OneMinusDstColorFactor|SrcAlphaSaturateFactor|ConstantColorFactor|OneMinusConstantColorFactor|ConstantAlphaFactor|OneMinusConstantAlphaFactor)}
		* @default SrcAlphaFactor
		*/
		this.blendSrc = 204;
		/**
		* Defines the blending destination factor.
		*
		* @type {(ZeroFactor|OneFactor|SrcColorFactor|OneMinusSrcColorFactor|SrcAlphaFactor|OneMinusSrcAlphaFactor|DstAlphaFactor|OneMinusDstAlphaFactor|DstColorFactor|OneMinusDstColorFactor|SrcAlphaSaturateFactor|ConstantColorFactor|OneMinusConstantColorFactor|ConstantAlphaFactor|OneMinusConstantAlphaFactor)}
		* @default OneMinusSrcAlphaFactor
		*/
		this.blendDst = 205;
		/**
		* Defines the blending equation.
		*
		* @type {(AddEquation|SubtractEquation|ReverseSubtractEquation|MinEquation|MaxEquation)}
		* @default AddEquation
		*/
		this.blendEquation = 100;
		/**
		* Defines the blending source alpha factor.
		*
		* @type {?(ZeroFactor|OneFactor|SrcColorFactor|OneMinusSrcColorFactor|SrcAlphaFactor|OneMinusSrcAlphaFactor|DstAlphaFactor|OneMinusDstAlphaFactor|DstColorFactor|OneMinusDstColorFactor|SrcAlphaSaturateFactor|ConstantColorFactor|OneMinusConstantColorFactor|ConstantAlphaFactor|OneMinusConstantAlphaFactor)}
		* @default null
		*/
		this.blendSrcAlpha = null;
		/**
		* Defines the blending destination alpha factor.
		*
		* @type {?(ZeroFactor|OneFactor|SrcColorFactor|OneMinusSrcColorFactor|SrcAlphaFactor|OneMinusSrcAlphaFactor|DstAlphaFactor|OneMinusDstAlphaFactor|DstColorFactor|OneMinusDstColorFactor|SrcAlphaSaturateFactor|ConstantColorFactor|OneMinusConstantColorFactor|ConstantAlphaFactor|OneMinusConstantAlphaFactor)}
		* @default null
		*/
		this.blendDstAlpha = null;
		/**
		* Defines the blending equation of the alpha channel.
		*
		* @type {?(AddEquation|SubtractEquation|ReverseSubtractEquation|MinEquation|MaxEquation)}
		* @default null
		*/
		this.blendEquationAlpha = null;
		/**
		* Represents the RGB values of the constant blend color.
		*
		* This property has only an effect when using custom blending with `ConstantColor` or `OneMinusConstantColor`.
		*
		* @type {Color}
		* @default (0,0,0)
		*/
		this.blendColor = new Color(0, 0, 0);
		/**
		* Represents the alpha value of the constant blend color.
		*
		* This property has only an effect when using custom blending with `ConstantAlpha` or `OneMinusConstantAlpha`.
		*
		* @type {number}
		* @default 0
		*/
		this.blendAlpha = 0;
		/**
		* Defines the depth function.
		*
		* @type {(NeverDepth|AlwaysDepth|LessDepth|LessEqualDepth|EqualDepth|GreaterEqualDepth|GreaterDepth|NotEqualDepth)}
		* @default LessEqualDepth
		*/
		this.depthFunc = 3;
		/**
		* Whether to have depth test enabled when rendering this material.
		* With `WebGLRenderer`, disabling the depth test also implicitly disables the depth write.
		* With the WebGPU backend of `WebGPURenderer`, depth is still written unless
		* {@link Material#depthWrite} is set to `false`.
		*
		* @type {boolean}
		* @default true
		*/
		this.depthTest = true;
		/**
		* Whether rendering this material has any effect on the depth buffer.
		*
		* When drawing 2D overlays it can be useful to disable the depth writing in
		* order to layer several things together without creating z-index artifacts.
		*
		* @type {boolean}
		* @default true
		*/
		this.depthWrite = true;
		/**
		* The bit mask to use when writing to the stencil buffer.
		*
		* @type {number}
		* @default 0xff
		*/
		this.stencilWriteMask = 255;
		/**
		* The stencil comparison function to use.
		*
		* @type {NeverStencilFunc|LessStencilFunc|EqualStencilFunc|LessEqualStencilFunc|GreaterStencilFunc|NotEqualStencilFunc|GreaterEqualStencilFunc|AlwaysStencilFunc}
		* @default AlwaysStencilFunc
		*/
		this.stencilFunc = 519;
		/**
		* The value to use when performing stencil comparisons or stencil operations.
		*
		* @type {number}
		* @default 0
		*/
		this.stencilRef = 0;
		/**
		* The bit mask to use when comparing against the stencil buffer.
		*
		* @type {number}
		* @default 0xff
		*/
		this.stencilFuncMask = 255;
		/**
		* Which stencil operation to perform when the comparison function returns `false`.
		*
		* @type {ZeroStencilOp|KeepStencilOp|ReplaceStencilOp|IncrementStencilOp|DecrementStencilOp|IncrementWrapStencilOp|DecrementWrapStencilOp|InvertStencilOp}
		* @default KeepStencilOp
		*/
		this.stencilFail = KeepStencilOp;
		/**
		* Which stencil operation to perform when the comparison function returns
		* `true` but the depth test fails.
		*
		* @type {ZeroStencilOp|KeepStencilOp|ReplaceStencilOp|IncrementStencilOp|DecrementStencilOp|IncrementWrapStencilOp|DecrementWrapStencilOp|InvertStencilOp}
		* @default KeepStencilOp
		*/
		this.stencilZFail = KeepStencilOp;
		/**
		* Which stencil operation to perform when the comparison function returns
		* `true` and the depth test passes.
		*
		* @type {ZeroStencilOp|KeepStencilOp|ReplaceStencilOp|IncrementStencilOp|DecrementStencilOp|IncrementWrapStencilOp|DecrementWrapStencilOp|InvertStencilOp}
		* @default KeepStencilOp
		*/
		this.stencilZPass = KeepStencilOp;
		/**
		* Whether stencil operations are performed against the stencil buffer. In
		* order to perform writes or comparisons against the stencil buffer this
		* value must be `true`.
		*
		* @type {boolean}
		* @default false
		*/
		this.stencilWrite = false;
		/**
		* User-defined clipping planes specified as THREE.Plane objects in world
		* space. These planes apply to the objects this material is attached to.
		* Points in space whose signed distance to the plane is negative are clipped
		* (not rendered). This requires {@link WebGLRenderer#localClippingEnabled} to
		* be `true`.
		*
		* Only supported with `WebGLRenderer`. With `WebGPURenderer`, use {@link ClippingGroup}.
		*
		* @type {?Array<Plane>}
		* @default null
		*/
		this.clippingPlanes = null;
		/**
		* Changes the behavior of clipping planes so that only their intersection is
		* clipped, rather than their union. Only supported with `WebGLRenderer`.
		*
		* @type {boolean}
		* @default false
		*/
		this.clipIntersection = false;
		/**
		* Defines whether to clip shadows according to the clipping planes specified
		* on this material. Only supported with `WebGLRenderer`.
		*
		* @type {boolean}
		* @default false
		*/
		this.clipShadows = false;
		/**
		* Defines which side of faces cast shadows. If `null`, the side casting shadows
		* is determined as follows:
		*
		* - When {@link Material#side} is set to `FrontSide`, the back side cast shadows.
		* - When {@link Material#side} is set to `BackSide`, the front side cast shadows.
		* - When {@link Material#side} is set to `DoubleSide`, both sides cast shadows.
		*
		* With `VSMShadowMap`, the side casting shadows matches {@link Material#side} instead.
		*
		* @type {?(FrontSide|BackSide|DoubleSide)}
		* @default null
		*/
		this.shadowSide = null;
		/**
		* Whether to render the material's color.
		*
		* This can be used in conjunction with {@link Object3D#renderOrder} to create invisible
		* objects that occlude other objects.
		*
		* @type {boolean}
		* @default true
		*/
		this.colorWrite = true;
		/**
		* Override the renderer's default precision for this material.
		*
		* @type {?('highp'|'mediump'|'lowp')}
		* @default null
		*/
		this.precision = null;
		/**
		* Whether to use polygon offset or not. When enabled, each fragment's depth value will
		* be offset after it is interpolated from the depth values of the appropriate vertices.
		* The offset is added before the depth test is performed and before the value is written
		* into the depth buffer.
		*
		* Can be useful for rendering hidden-line images, for applying decals to surfaces, and for
		* rendering solids with highlighted edges.
		*
		* @type {boolean}
		* @default false
		*/
		this.polygonOffset = false;
		/**
		* Specifies a scale factor that is used to create a variable depth offset for each polygon.
		*
		* @type {number}
		* @default 0
		*/
		this.polygonOffsetFactor = 0;
		/**
		* Is multiplied by an implementation-specific value to create a constant depth offset.
		*
		* @type {number}
		* @default 0
		*/
		this.polygonOffsetUnits = 0;
		/**
		* Whether to apply dithering to the color to remove the appearance of banding.
		*
		* @type {boolean}
		* @default false
		*/
		this.dithering = false;
		/**
		* Whether alpha to coverage should be enabled or not. Can only be used with MSAA-enabled contexts
		* (meaning when the renderer was created with *antialias* parameter set to `true`). Enabling this
		* will smooth aliasing on clip plane edges and alphaTest-clipped edges.
		*
		* @type {boolean}
		* @default false
		*/
		this.alphaToCoverage = false;
		/**
		* Whether to premultiply the alpha (transparency) value.
		*
		* @type {boolean}
		* @default false
		*/
		this.premultipliedAlpha = false;
		/**
		* Whether double-sided, transparent objects should be rendered with a single pass or not.
		*
		* The engine renders double-sided, transparent objects with two draw calls (back faces first,
		* then front faces) to mitigate transparency artifacts. There are scenarios however where this
		* approach produces no quality gains but still doubles draw calls e.g. when rendering flat
		* vegetation like grass sprites. In these cases, set the `forceSinglePass` flag to `true` to
		* disable the two pass rendering to avoid performance issues.
		*
		* @type {boolean}
		* @default false
		*/
		this.forceSinglePass = false;
		/**
		* Whether it's possible to override the material with {@link Scene#overrideMaterial} or not.
		*
		* @type {boolean}
		* @default true
		*/
		this.allowOverride = true;
		/**
		* Defines whether 3D objects using this material are visible.
		*
		* @type {boolean}
		* @default true
		*/
		this.visible = true;
		/**
		* Defines whether this material is tone mapped according to the renderer's tone mapping setting.
		*
		* It is ignored when rendering to a render target or using post processing or when using
		* `WebGPURenderer`. In all these cases, all materials are honored by tone mapping.
		*
		* @type {boolean}
		* @default true
		*/
		this.toneMapped = true;
		/**
		* An object that can be used to store custom data about the Material. It
		* should not hold references to functions as these will not be cloned.
		*
		* @type {Object}
		*/
		this.userData = {};
		/**
		* This starts at `0` and counts how many times {@link Material#needsUpdate} is set to `true`.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.version = 0;
		this._alphaTest = 0;
	}
	/**
	* Sets the alpha value to be used when running an alpha test. The material
	* will not be rendered if the opacity is lower than this value.
	*
	* @type {number}
	* @default 0
	*/
	get alphaTest() {
		return this._alphaTest;
	}
	set alphaTest(value) {
		if (this._alphaTest > 0 !== value > 0) this.version++;
		this._alphaTest = value;
	}
	/**
	* An optional callback that is executed immediately before the material is used to render a 3D object.
	*
	* This method can only be used when rendering with {@link WebGLRenderer}.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Scene} scene - The scene.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Object3D} object - The 3D object.
	* @param {Object} group - The geometry group data.
	*/
	onBeforeRender() {}
	/**
	* An optional callback that is executed immediately before the shader
	* program is compiled. This function is called with the shader source code
	* as a parameter. Useful for the modification of built-in materials.
	*
	* This method can only be used when rendering with {@link WebGLRenderer}. The
	* recommended approach when customizing materials is to use `WebGPURenderer` with the new
	* Node Material system and [TSL](https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language).
	*
	* @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
	* @param {WebGLRenderer} renderer - A reference to the renderer.
	*/
	onBeforeCompile() {}
	/**
	* In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
	* values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
	* shader or recompile the shader for this material as needed.
	*
	* This method can only be used when rendering with {@link WebGLRenderer}.
	*
	* @return {string} The custom program cache key.
	*/
	customProgramCacheKey() {
		return this.onBeforeCompile.toString();
	}
	/**
	* This method can be used to set default values from parameter objects.
	* It is a generic implementation so it can be used with different types
	* of materials.
	*
	* @param {Object} [values] - The material values to set.
	*/
	setValues(values) {
		if (values === void 0) return;
		for (const key in values) {
			const newValue = values[key];
			if (newValue === void 0) {
				warn(`Material: parameter '${key}' has value of undefined.`);
				continue;
			}
			const currentValue = this[key];
			if (currentValue === void 0) {
				warn(`Material: '${key}' is not a property of THREE.${this.type}.`);
				continue;
			}
			if (currentValue && currentValue.isColor) currentValue.set(newValue);
			else if (currentValue && currentValue.isVector2 && newValue && newValue.isVector2 || currentValue && currentValue.isEuler && newValue && newValue.isEuler || currentValue && currentValue.isVector3 && newValue && newValue.isVector3) currentValue.copy(newValue);
			else this[key] = newValue;
		}
	}
	/**
	* Serializes the material into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized material.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		if (isRootObject) meta = {
			textures: {},
			images: {}
		};
		const data = { metadata: {
			version: 4.7,
			type: "Material",
			generator: "Material.toJSON"
		} };
		data.uuid = this.uuid;
		data.type = this.type;
		data.blending = this.blending;
		data.side = this.side;
		data.shadowSide = this.shadowSide;
		data.vertexColors = this.vertexColors;
		data.opacity = this.opacity;
		data.transparent = this.transparent;
		data.blendSrc = this.blendSrc;
		data.blendDst = this.blendDst;
		data.blendEquation = this.blendEquation;
		data.blendSrcAlpha = this.blendSrcAlpha;
		data.blendDstAlpha = this.blendDstAlpha;
		data.blendEquationAlpha = this.blendEquationAlpha;
		data.blendColor = this.blendColor.getHex();
		data.blendAlpha = this.blendAlpha;
		data.depthFunc = this.depthFunc;
		data.depthTest = this.depthTest;
		data.depthWrite = this.depthWrite;
		data.colorWrite = this.colorWrite;
		data.clipIntersection = this.clipIntersection;
		data.clipShadows = this.clipShadows;
		data.stencilWriteMask = this.stencilWriteMask;
		data.stencilFunc = this.stencilFunc;
		data.stencilRef = this.stencilRef;
		data.stencilFuncMask = this.stencilFuncMask;
		data.stencilFail = this.stencilFail;
		data.stencilZFail = this.stencilZFail;
		data.stencilZPass = this.stencilZPass;
		data.stencilWrite = this.stencilWrite;
		data.polygonOffset = this.polygonOffset;
		data.polygonOffsetFactor = this.polygonOffsetFactor;
		data.polygonOffsetUnits = this.polygonOffsetUnits;
		data.dithering = this.dithering;
		data.alphaTest = this.alphaTest;
		data.alphaHash = this.alphaHash;
		data.alphaToCoverage = this.alphaToCoverage;
		data.premultipliedAlpha = this.premultipliedAlpha;
		data.forceSinglePass = this.forceSinglePass;
		data.allowOverride = this.allowOverride;
		data.visible = this.visible;
		data.toneMapped = this.toneMapped;
		data.name = this.name;
		if (this.color && this.color.isColor) data.color = this.color.getHex();
		if (this.roughness !== void 0) data.roughness = this.roughness;
		if (this.metalness !== void 0) data.metalness = this.metalness;
		if (this.sheen !== void 0) data.sheen = this.sheen;
		if (this.sheenColor && this.sheenColor.isColor) data.sheenColor = this.sheenColor.getHex();
		if (this.sheenRoughness !== void 0) data.sheenRoughness = this.sheenRoughness;
		if (this.emissive && this.emissive.isColor) data.emissive = this.emissive.getHex();
		if (this.emissiveIntensity !== void 0) data.emissiveIntensity = this.emissiveIntensity;
		if (this.specular && this.specular.isColor) data.specular = this.specular.getHex();
		if (this.specularIntensity !== void 0) data.specularIntensity = this.specularIntensity;
		if (this.specularColor && this.specularColor.isColor) data.specularColor = this.specularColor.getHex();
		if (this.shininess !== void 0) data.shininess = this.shininess;
		if (this.clearcoat !== void 0) data.clearcoat = this.clearcoat;
		if (this.clearcoatRoughness !== void 0) data.clearcoatRoughness = this.clearcoatRoughness;
		if (this.diffuseRoughness !== void 0) data.diffuseRoughness = this.diffuseRoughness;
		if (this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture) data.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(meta).uuid;
		if (this.clearcoatMap && this.clearcoatMap.isTexture) data.clearcoatMap = this.clearcoatMap.toJSON(meta).uuid;
		if (this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture) data.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(meta).uuid;
		if (this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture) {
			data.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(meta).uuid;
			data.clearcoatNormalScale = this.clearcoatNormalScale.toArray();
		}
		if (this.sheenColorMap && this.sheenColorMap.isTexture) data.sheenColorMap = this.sheenColorMap.toJSON(meta).uuid;
		if (this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture) data.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(meta).uuid;
		if (this.dispersion !== void 0) data.dispersion = this.dispersion;
		if (this.retroreflectivity !== void 0) data.retroreflectivity = this.retroreflectivity;
		if (this.iridescence !== void 0) data.iridescence = this.iridescence;
		if (this.iridescenceIOR !== void 0) data.iridescenceIOR = this.iridescenceIOR;
		if (this.iridescenceThicknessMinimum !== void 0) data.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum;
		if (this.iridescenceThicknessMaximum !== void 0) data.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum;
		if (this.iridescenceMap && this.iridescenceMap.isTexture) data.iridescenceMap = this.iridescenceMap.toJSON(meta).uuid;
		if (this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture) data.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(meta).uuid;
		if (this.anisotropy !== void 0) data.anisotropy = this.anisotropy;
		if (this.anisotropyRotation !== void 0) data.anisotropyRotation = this.anisotropyRotation;
		if (this.anisotropyMap && this.anisotropyMap.isTexture) data.anisotropyMap = this.anisotropyMap.toJSON(meta).uuid;
		if (this.map && this.map.isTexture) data.map = this.map.toJSON(meta).uuid;
		if (this.matcap && this.matcap.isTexture) data.matcap = this.matcap.toJSON(meta).uuid;
		if (this.alphaMap && this.alphaMap.isTexture) data.alphaMap = this.alphaMap.toJSON(meta).uuid;
		if (this.lightMap && this.lightMap.isTexture) {
			data.lightMap = this.lightMap.toJSON(meta).uuid;
			data.lightMapIntensity = this.lightMapIntensity;
		}
		if (this.aoMap && this.aoMap.isTexture) {
			data.aoMap = this.aoMap.toJSON(meta).uuid;
			data.aoMapIntensity = this.aoMapIntensity;
		}
		if (this.bumpMap && this.bumpMap.isTexture) {
			data.bumpMap = this.bumpMap.toJSON(meta).uuid;
			data.bumpScale = this.bumpScale;
		}
		if (this.normalMap && this.normalMap.isTexture) {
			data.normalMap = this.normalMap.toJSON(meta).uuid;
			data.normalMapType = this.normalMapType;
			data.normalScale = this.normalScale.toArray();
		}
		if (this.displacementMap && this.displacementMap.isTexture) {
			data.displacementMap = this.displacementMap.toJSON(meta).uuid;
			data.displacementScale = this.displacementScale;
			data.displacementBias = this.displacementBias;
		}
		if (this.roughnessMap && this.roughnessMap.isTexture) data.roughnessMap = this.roughnessMap.toJSON(meta).uuid;
		if (this.metalnessMap && this.metalnessMap.isTexture) data.metalnessMap = this.metalnessMap.toJSON(meta).uuid;
		if (this.emissiveMap && this.emissiveMap.isTexture) data.emissiveMap = this.emissiveMap.toJSON(meta).uuid;
		if (this.specularMap && this.specularMap.isTexture) data.specularMap = this.specularMap.toJSON(meta).uuid;
		if (this.specularIntensityMap && this.specularIntensityMap.isTexture) data.specularIntensityMap = this.specularIntensityMap.toJSON(meta).uuid;
		if (this.specularColorMap && this.specularColorMap.isTexture) data.specularColorMap = this.specularColorMap.toJSON(meta).uuid;
		if (this.envMap && this.envMap.isTexture) {
			data.envMap = this.envMap.toJSON(meta).uuid;
			if (this.combine !== void 0) data.combine = this.combine;
		}
		if (this.envMapRotation !== void 0) data.envMapRotation = this.envMapRotation.toArray();
		if (this.envMapIntensity !== void 0) data.envMapIntensity = this.envMapIntensity;
		if (this.reflectivity !== void 0) data.reflectivity = this.reflectivity;
		if (this.refractionRatio !== void 0) data.refractionRatio = this.refractionRatio;
		if (this.gradientMap && this.gradientMap.isTexture) data.gradientMap = this.gradientMap.toJSON(meta).uuid;
		if (this.transmission !== void 0) data.transmission = this.transmission;
		if (this.transmissionMap && this.transmissionMap.isTexture) data.transmissionMap = this.transmissionMap.toJSON(meta).uuid;
		if (this.thickness !== void 0) data.thickness = this.thickness;
		if (this.thicknessMap && this.thicknessMap.isTexture) data.thicknessMap = this.thicknessMap.toJSON(meta).uuid;
		if (this.attenuationDistance !== void 0) data.attenuationDistance = this.attenuationDistance;
		if (this.attenuationColor !== void 0) data.attenuationColor = this.attenuationColor.getHex();
		if (this.size !== void 0) data.size = this.size;
		if (this.sizeAttenuation !== void 0) data.sizeAttenuation = this.sizeAttenuation;
		if (Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0) data.clippingPlanes = this.clippingPlanes.map((plane) => plane.toJSON());
		if (this.rotation !== void 0) data.rotation = this.rotation;
		if (this.depthPacking !== void 0) data.depthPacking = this.depthPacking;
		if (this.linewidth !== void 0) data.linewidth = this.linewidth;
		if (this.linecap !== void 0) data.linecap = this.linecap;
		if (this.linejoin !== void 0) data.linejoin = this.linejoin;
		if (this.dashSize !== void 0) data.dashSize = this.dashSize;
		if (this.gapSize !== void 0) data.gapSize = this.gapSize;
		if (this.scale !== void 0) data.scale = this.scale;
		if (this.wireframe !== void 0) data.wireframe = this.wireframe;
		if (this.wireframeLinewidth !== void 0) data.wireframeLinewidth = this.wireframeLinewidth;
		if (this.wireframeLinecap !== void 0) data.wireframeLinecap = this.wireframeLinecap;
		if (this.wireframeLinejoin !== void 0) data.wireframeLinejoin = this.wireframeLinejoin;
		if (this.flatShading !== void 0) data.flatShading = this.flatShading;
		if (this.fog !== void 0) data.fog = this.fog;
		if (Object.keys(this.userData).length > 0) data.userData = this.userData;
		function extractFromCache(cache) {
			const values = [];
			for (const key in cache) {
				const data = cache[key];
				delete data.metadata;
				values.push(data);
			}
			return values;
		}
		if (isRootObject) {
			const textures = extractFromCache(meta.textures);
			const images = extractFromCache(meta.images);
			if (textures.length > 0) data.textures = textures;
			if (images.length > 0) data.images = images;
		}
		return data;
	}
	/**
	* Deserializes the material from the given JSON.
	*
	* @param {Object} json - The JSON holding the serialized material.
	* @param {Object<string,Texture>} textures - A dictionary holding textures referenced by the material.
	* @return {Material} A reference to this material.
	*/
	fromJSON(json, textures) {
		if (json.uuid !== void 0) this.uuid = json.uuid;
		if (json.name !== void 0) this.name = json.name;
		if (json.color !== void 0 && this.color !== void 0) this.color.setHex(json.color);
		if (json.roughness !== void 0) this.roughness = json.roughness;
		if (json.metalness !== void 0) this.metalness = json.metalness;
		if (json.sheen !== void 0) this.sheen = json.sheen;
		if (json.sheenColor !== void 0) this.sheenColor = new Color().setHex(json.sheenColor);
		if (json.sheenRoughness !== void 0) this.sheenRoughness = json.sheenRoughness;
		if (json.emissive !== void 0 && this.emissive !== void 0) this.emissive.setHex(json.emissive);
		if (json.specular !== void 0 && this.specular !== void 0) this.specular.setHex(json.specular);
		if (json.specularIntensity !== void 0) this.specularIntensity = json.specularIntensity;
		if (json.specularColor !== void 0 && this.specularColor !== void 0) this.specularColor.setHex(json.specularColor);
		if (json.shininess !== void 0) this.shininess = json.shininess;
		if (json.clearcoat !== void 0) this.clearcoat = json.clearcoat;
		if (json.clearcoatRoughness !== void 0) this.clearcoatRoughness = json.clearcoatRoughness;
		if (json.diffuseRoughness !== void 0) this.diffuseRoughness = json.diffuseRoughness;
		if (json.dispersion !== void 0) this.dispersion = json.dispersion;
		if (json.retroreflectivity !== void 0) this.retroreflectivity = json.retroreflectivity;
		if (json.iridescence !== void 0) this.iridescence = json.iridescence;
		if (json.iridescenceIOR !== void 0) this.iridescenceIOR = json.iridescenceIOR;
		if (json.iridescenceThicknessMinimum !== void 0) this.iridescenceThicknessMinimum = json.iridescenceThicknessMinimum;
		if (json.iridescenceThicknessMaximum !== void 0) this.iridescenceThicknessMaximum = json.iridescenceThicknessMaximum;
		if (json.iridescenceThicknessRange !== void 0) {
			this.iridescenceThicknessMinimum = json.iridescenceThicknessRange[0];
			this.iridescenceThicknessMaximum = json.iridescenceThicknessRange[1];
		}
		if (json.transmission !== void 0) this.transmission = json.transmission;
		if (json.thickness !== void 0) this.thickness = json.thickness;
		if (json.attenuationDistance !== void 0) this.attenuationDistance = json.attenuationDistance === null ? 1e400 : json.attenuationDistance;
		if (json.attenuationColor !== void 0 && this.attenuationColor !== void 0) this.attenuationColor.setHex(json.attenuationColor);
		if (json.anisotropy !== void 0) this.anisotropy = json.anisotropy;
		if (json.anisotropyRotation !== void 0) this.anisotropyRotation = json.anisotropyRotation;
		if (json.fog !== void 0) this.fog = json.fog;
		if (json.flatShading !== void 0) this.flatShading = json.flatShading;
		if (json.blending !== void 0) this.blending = json.blending;
		if (json.combine !== void 0) this.combine = json.combine;
		if (json.side !== void 0) this.side = json.side;
		if (json.shadowSide !== void 0) this.shadowSide = json.shadowSide;
		if (json.opacity !== void 0) this.opacity = json.opacity;
		if (json.transparent !== void 0) this.transparent = json.transparent;
		if (json.alphaTest !== void 0) this.alphaTest = json.alphaTest;
		if (json.alphaHash !== void 0) this.alphaHash = json.alphaHash;
		if (json.depthFunc !== void 0) this.depthFunc = json.depthFunc;
		if (json.depthTest !== void 0) this.depthTest = json.depthTest;
		if (json.depthWrite !== void 0) this.depthWrite = json.depthWrite;
		if (json.colorWrite !== void 0) this.colorWrite = json.colorWrite;
		if (json.clippingPlanes !== void 0) this.clippingPlanes = json.clippingPlanes.map((plane) => new Plane().fromJSON(plane));
		if (json.clipIntersection !== void 0) this.clipIntersection = json.clipIntersection;
		if (json.clipShadows !== void 0) this.clipShadows = json.clipShadows;
		if (json.depthPacking !== void 0) this.depthPacking = json.depthPacking;
		if (json.blendSrc !== void 0) this.blendSrc = json.blendSrc;
		if (json.blendDst !== void 0) this.blendDst = json.blendDst;
		if (json.blendEquation !== void 0) this.blendEquation = json.blendEquation;
		if (json.blendSrcAlpha !== void 0) this.blendSrcAlpha = json.blendSrcAlpha;
		if (json.blendDstAlpha !== void 0) this.blendDstAlpha = json.blendDstAlpha;
		if (json.blendEquationAlpha !== void 0) this.blendEquationAlpha = json.blendEquationAlpha;
		if (json.blendColor !== void 0 && this.blendColor !== void 0) this.blendColor.setHex(json.blendColor);
		if (json.blendAlpha !== void 0) this.blendAlpha = json.blendAlpha;
		if (json.stencilWriteMask !== void 0) this.stencilWriteMask = json.stencilWriteMask;
		if (json.stencilFunc !== void 0) this.stencilFunc = json.stencilFunc;
		if (json.stencilRef !== void 0) this.stencilRef = json.stencilRef;
		if (json.stencilFuncMask !== void 0) this.stencilFuncMask = json.stencilFuncMask;
		if (json.stencilFail !== void 0) this.stencilFail = json.stencilFail;
		if (json.stencilZFail !== void 0) this.stencilZFail = json.stencilZFail;
		if (json.stencilZPass !== void 0) this.stencilZPass = json.stencilZPass;
		if (json.stencilWrite !== void 0) this.stencilWrite = json.stencilWrite;
		if (json.wireframe !== void 0) this.wireframe = json.wireframe;
		if (json.wireframeLinewidth !== void 0) this.wireframeLinewidth = json.wireframeLinewidth;
		if (json.wireframeLinecap !== void 0) this.wireframeLinecap = json.wireframeLinecap;
		if (json.wireframeLinejoin !== void 0) this.wireframeLinejoin = json.wireframeLinejoin;
		if (json.rotation !== void 0) this.rotation = json.rotation;
		if (json.linewidth !== void 0) this.linewidth = json.linewidth;
		if (json.linecap !== void 0) this.linecap = json.linecap;
		if (json.linejoin !== void 0) this.linejoin = json.linejoin;
		if (json.dashSize !== void 0) this.dashSize = json.dashSize;
		if (json.gapSize !== void 0) this.gapSize = json.gapSize;
		if (json.scale !== void 0) this.scale = json.scale;
		if (json.polygonOffset !== void 0) this.polygonOffset = json.polygonOffset;
		if (json.polygonOffsetFactor !== void 0) this.polygonOffsetFactor = json.polygonOffsetFactor;
		if (json.polygonOffsetUnits !== void 0) this.polygonOffsetUnits = json.polygonOffsetUnits;
		if (json.dithering !== void 0) this.dithering = json.dithering;
		if (json.alphaToCoverage !== void 0) this.alphaToCoverage = json.alphaToCoverage;
		if (json.premultipliedAlpha !== void 0) this.premultipliedAlpha = json.premultipliedAlpha;
		if (json.forceSinglePass !== void 0) this.forceSinglePass = json.forceSinglePass;
		if (json.allowOverride !== void 0) this.allowOverride = json.allowOverride;
		if (json.visible !== void 0) this.visible = json.visible;
		if (json.toneMapped !== void 0) this.toneMapped = json.toneMapped;
		if (json.userData !== void 0) this.userData = json.userData;
		if (json.vertexColors !== void 0) {
			if (typeof json.vertexColors === "number") this.vertexColors = json.vertexColors > 0;
			else this.vertexColors = json.vertexColors;
		}
		if (json.size !== void 0) this.size = json.size;
		if (json.sizeAttenuation !== void 0) this.sizeAttenuation = json.sizeAttenuation;
		if (json.map !== void 0) this.map = textures[json.map] || null;
		if (json.matcap !== void 0) this.matcap = textures[json.matcap] || null;
		if (json.alphaMap !== void 0) this.alphaMap = textures[json.alphaMap] || null;
		if (json.bumpMap !== void 0) this.bumpMap = textures[json.bumpMap] || null;
		if (json.bumpScale !== void 0) this.bumpScale = json.bumpScale;
		if (json.normalMap !== void 0) this.normalMap = textures[json.normalMap] || null;
		if (json.normalMapType !== void 0) this.normalMapType = json.normalMapType;
		if (json.normalScale !== void 0) {
			let normalScale = json.normalScale;
			if (Array.isArray(normalScale) === false) normalScale = [normalScale, normalScale];
			this.normalScale = new Vector2().fromArray(normalScale);
		}
		if (json.displacementMap !== void 0) this.displacementMap = textures[json.displacementMap] || null;
		if (json.displacementScale !== void 0) this.displacementScale = json.displacementScale;
		if (json.displacementBias !== void 0) this.displacementBias = json.displacementBias;
		if (json.roughnessMap !== void 0) this.roughnessMap = textures[json.roughnessMap] || null;
		if (json.metalnessMap !== void 0) this.metalnessMap = textures[json.metalnessMap] || null;
		if (json.emissiveMap !== void 0) this.emissiveMap = textures[json.emissiveMap] || null;
		if (json.emissiveIntensity !== void 0) this.emissiveIntensity = json.emissiveIntensity;
		if (json.specularMap !== void 0) this.specularMap = textures[json.specularMap] || null;
		if (json.specularIntensityMap !== void 0) this.specularIntensityMap = textures[json.specularIntensityMap] || null;
		if (json.specularColorMap !== void 0) this.specularColorMap = textures[json.specularColorMap] || null;
		if (json.envMap !== void 0) this.envMap = textures[json.envMap] || null;
		if (json.envMapRotation !== void 0) this.envMapRotation.fromArray(json.envMapRotation);
		if (json.envMapIntensity !== void 0) this.envMapIntensity = json.envMapIntensity;
		if (json.reflectivity !== void 0) this.reflectivity = json.reflectivity;
		if (json.refractionRatio !== void 0) this.refractionRatio = json.refractionRatio;
		if (json.lightMap !== void 0) this.lightMap = textures[json.lightMap] || null;
		if (json.lightMapIntensity !== void 0) this.lightMapIntensity = json.lightMapIntensity;
		if (json.aoMap !== void 0) this.aoMap = textures[json.aoMap] || null;
		if (json.aoMapIntensity !== void 0) this.aoMapIntensity = json.aoMapIntensity;
		if (json.gradientMap !== void 0) this.gradientMap = textures[json.gradientMap] || null;
		if (json.clearcoatMap !== void 0) this.clearcoatMap = textures[json.clearcoatMap] || null;
		if (json.clearcoatRoughnessMap !== void 0) this.clearcoatRoughnessMap = textures[json.clearcoatRoughnessMap] || null;
		if (json.clearcoatNormalMap !== void 0) this.clearcoatNormalMap = textures[json.clearcoatNormalMap] || null;
		if (json.clearcoatNormalScale !== void 0) this.clearcoatNormalScale = new Vector2().fromArray(json.clearcoatNormalScale);
		if (json.diffuseRoughnessMap !== void 0) this.diffuseRoughnessMap = textures[json.diffuseRoughnessMap] || null;
		if (json.iridescenceMap !== void 0) this.iridescenceMap = textures[json.iridescenceMap] || null;
		if (json.iridescenceThicknessMap !== void 0) this.iridescenceThicknessMap = textures[json.iridescenceThicknessMap] || null;
		if (json.transmissionMap !== void 0) this.transmissionMap = textures[json.transmissionMap] || null;
		if (json.thicknessMap !== void 0) this.thicknessMap = textures[json.thicknessMap] || null;
		if (json.anisotropyMap !== void 0) this.anisotropyMap = textures[json.anisotropyMap] || null;
		if (json.sheenColorMap !== void 0) this.sheenColorMap = textures[json.sheenColorMap] || null;
		if (json.sheenRoughnessMap !== void 0) this.sheenRoughnessMap = textures[json.sheenRoughnessMap] || null;
		return this;
	}
	/**
	* Returns a new material with copied values from this instance.
	*
	* @return {Material} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Copies the values of the given material to this instance.
	*
	* @param {Material} source - The material to copy.
	* @return {Material} A reference to this instance.
	*/
	copy(source) {
		this.name = source.name;
		this.blending = source.blending;
		this.side = source.side;
		this.vertexColors = source.vertexColors;
		this.opacity = source.opacity;
		this.transparent = source.transparent;
		this.blendSrc = source.blendSrc;
		this.blendDst = source.blendDst;
		this.blendEquation = source.blendEquation;
		this.blendSrcAlpha = source.blendSrcAlpha;
		this.blendDstAlpha = source.blendDstAlpha;
		this.blendEquationAlpha = source.blendEquationAlpha;
		this.blendColor.copy(source.blendColor);
		this.blendAlpha = source.blendAlpha;
		this.depthFunc = source.depthFunc;
		this.depthTest = source.depthTest;
		this.depthWrite = source.depthWrite;
		this.stencilWriteMask = source.stencilWriteMask;
		this.stencilFunc = source.stencilFunc;
		this.stencilRef = source.stencilRef;
		this.stencilFuncMask = source.stencilFuncMask;
		this.stencilFail = source.stencilFail;
		this.stencilZFail = source.stencilZFail;
		this.stencilZPass = source.stencilZPass;
		this.stencilWrite = source.stencilWrite;
		const srcPlanes = source.clippingPlanes;
		let dstPlanes = null;
		if (srcPlanes !== null) {
			const n = srcPlanes.length;
			dstPlanes = new Array(n);
			for (let i = 0; i !== n; ++i) dstPlanes[i] = srcPlanes[i].clone();
		}
		this.clippingPlanes = dstPlanes;
		this.clipIntersection = source.clipIntersection;
		this.clipShadows = source.clipShadows;
		this.shadowSide = source.shadowSide;
		this.colorWrite = source.colorWrite;
		this.precision = source.precision;
		this.polygonOffset = source.polygonOffset;
		this.polygonOffsetFactor = source.polygonOffsetFactor;
		this.polygonOffsetUnits = source.polygonOffsetUnits;
		this.dithering = source.dithering;
		this.alphaTest = source.alphaTest;
		this.alphaHash = source.alphaHash;
		this.alphaToCoverage = source.alphaToCoverage;
		this.premultipliedAlpha = source.premultipliedAlpha;
		this.forceSinglePass = source.forceSinglePass;
		this.allowOverride = source.allowOverride;
		this.visible = source.visible;
		this.toneMapped = source.toneMapped;
		this.userData = JSON.parse(JSON.stringify(source.userData));
		return this;
	}
	/**
	* Frees the GPU-related resources allocated by this instance. Call this
	* method whenever this instance is no longer used in your app.
	*
	* @fires Material#dispose
	*/
	dispose() {
		/**
		* Fires when the material has been disposed of.
		*
		* @event Material#dispose
		* @type {Object}
		*/
		this.dispatchEvent({ type: "dispose" });
	}
	/**
	* Setting this property to `true` indicates the engine the material
	* needs to be recompiled.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsUpdate(value) {
		if (value === true) this.version++;
	}
};
const _vector$7 = /*@__PURE__*/ new Vector3();
const _segCenter = /*@__PURE__*/ new Vector3();
const _segDir = /*@__PURE__*/ new Vector3();
const _diff = /*@__PURE__*/ new Vector3();
/**
* A ray that emits from an origin in a certain direction. The class is used by
* {@link Raycaster} to assist with raycasting. Raycasting is used for
* mouse picking (working out what objects in the 3D space the mouse is over)
* amongst other things.
*/
var Ray = class {
	/**
	* Constructs a new ray.
	*
	* @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
	* @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
	*/
	constructor(origin = new Vector3(), direction = new Vector3(0, 0, -1)) {
		/**
		* The origin of the ray.
		*
		* @type {Vector3}
		*/
		this.origin = origin;
		/**
		* The (normalized) direction of the ray.
		*
		* @type {Vector3}
		*/
		this.direction = direction;
	}
	/**
	* Sets the ray's components by copying the given values.
	*
	* @param {Vector3} origin - The origin.
	* @param {Vector3} direction - The direction.
	* @return {Ray} A reference to this ray.
	*/
	set(origin, direction) {
		this.origin.copy(origin);
		this.direction.copy(direction);
		return this;
	}
	/**
	* Copies the values of the given ray to this instance.
	*
	* @param {Ray} ray - The ray to copy.
	* @return {Ray} A reference to this ray.
	*/
	copy(ray) {
		this.origin.copy(ray.origin);
		this.direction.copy(ray.direction);
		return this;
	}
	/**
	* Returns a vector that is located at a given distance along this ray.
	*
	* @param {number} t - The distance along the ray to retrieve a position for.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} A position on the ray.
	*/
	at(t, target) {
		return target.copy(this.origin).addScaledVector(this.direction, t);
	}
	/**
	* Adjusts the direction of the ray to point at the given vector in world space.
	*
	* @param {Vector3} v - The target position.
	* @return {Ray} A reference to this ray.
	*/
	lookAt(v) {
		this.direction.copy(v).sub(this.origin).normalize();
		return this;
	}
	/**
	* Shift the origin of this ray along its direction by the given distance.
	*
	* @param {number} t - The distance along the ray to interpolate.
	* @return {Ray} A reference to this ray.
	*/
	recast(t) {
		this.origin.copy(this.at(t, _vector$7));
		return this;
	}
	/**
	* Returns the point along this ray that is closest to the given point.
	*
	* @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {Vector3} The closest point on this ray.
	*/
	closestPointToPoint(point, target) {
		target.subVectors(point, this.origin);
		const directionDistance = target.dot(this.direction);
		if (directionDistance < 0) return target.copy(this.origin);
		return target.copy(this.origin).addScaledVector(this.direction, directionDistance);
	}
	/**
	* Returns the distance of the closest approach between this ray and the given point.
	*
	* @param {Vector3} point - A point in 3D space to compute the distance to.
	* @return {number} The distance.
	*/
	distanceToPoint(point) {
		return Math.sqrt(this.distanceSqToPoint(point));
	}
	/**
	* Returns the squared distance of the closest approach between this ray and the given point.
	*
	* @param {Vector3} point - A point in 3D space to compute the distance to.
	* @return {number} The squared distance.
	*/
	distanceSqToPoint(point) {
		const directionDistance = _vector$7.subVectors(point, this.origin).dot(this.direction);
		if (directionDistance < 0) return this.origin.distanceToSquared(point);
		_vector$7.copy(this.origin).addScaledVector(this.direction, directionDistance);
		return _vector$7.distanceToSquared(point);
	}
	/**
	* Returns the squared distance between this ray and the given line segment.
	*
	* @param {Vector3} v0 - The start point of the line segment.
	* @param {Vector3} v1 - The end point of the line segment.
	* @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
	* @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
	* @return {number} The squared distance.
	*/
	distanceSqToSegment(v0, v1, optionalPointOnRay, optionalPointOnSegment) {
		_segCenter.copy(v0).add(v1).multiplyScalar(.5);
		_segDir.copy(v1).sub(v0).normalize();
		_diff.copy(this.origin).sub(_segCenter);
		const segExtent = v0.distanceTo(v1) * .5;
		const a01 = -this.direction.dot(_segDir);
		const b0 = _diff.dot(this.direction);
		const b1 = -_diff.dot(_segDir);
		const c = _diff.lengthSq();
		const det = Math.abs(1 - a01 * a01);
		let s0, s1, sqrDist, extDet;
		if (det > 0) {
			s0 = a01 * b1 - b0;
			s1 = a01 * b0 - b1;
			extDet = segExtent * det;
			if (s0 >= 0) {
				if (s1 >= -extDet) {
					if (s1 <= extDet) {
						const invDet = 1 / det;
						s0 *= invDet;
						s1 *= invDet;
						sqrDist = s0 * (s0 + a01 * s1 + 2 * b0) + s1 * (a01 * s0 + s1 + 2 * b1) + c;
					} else {
						s1 = segExtent;
						s0 = Math.max(0, -(a01 * s1 + b0));
						sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
					}
				} else {
					s1 = -segExtent;
					s0 = Math.max(0, -(a01 * s1 + b0));
					sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
				}
			} else if (s1 <= -extDet) {
				s0 = Math.max(0, -(-a01 * segExtent + b0));
				s1 = s0 > 0 ? -segExtent : Math.min(Math.max(-segExtent, -b1), segExtent);
				sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
			} else if (s1 <= extDet) {
				s0 = 0;
				s1 = Math.min(Math.max(-segExtent, -b1), segExtent);
				sqrDist = s1 * (s1 + 2 * b1) + c;
			} else {
				s0 = Math.max(0, -(a01 * segExtent + b0));
				s1 = s0 > 0 ? segExtent : Math.min(Math.max(-segExtent, -b1), segExtent);
				sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
			}
		} else {
			s1 = a01 > 0 ? -segExtent : segExtent;
			s0 = Math.max(0, -(a01 * s1 + b0));
			sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
		}
		if (optionalPointOnRay) optionalPointOnRay.copy(this.origin).addScaledVector(this.direction, s0);
		if (optionalPointOnSegment) optionalPointOnSegment.copy(_segCenter).addScaledVector(_segDir, s1);
		return sqrDist;
	}
	/**
	* Intersects this ray with the given sphere, returning the intersection
	* point or `null` if there is no intersection.
	*
	* @param {Sphere} sphere - The sphere to intersect.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {?Vector3} The intersection point.
	*/
	intersectSphere(sphere, target) {
		if (sphere.radius < 0) return null;
		_vector$7.subVectors(sphere.center, this.origin);
		const tca = _vector$7.dot(this.direction);
		const d2 = _vector$7.dot(_vector$7) - tca * tca;
		const radius2 = sphere.radius * sphere.radius;
		if (d2 > radius2) return null;
		const thc = Math.sqrt(radius2 - d2);
		const t0 = tca - thc;
		const t1 = tca + thc;
		if (t1 < 0) return null;
		if (t0 < 0) return this.at(t1, target);
		return this.at(t0, target);
	}
	/**
	* Returns `true` if this ray intersects with the given sphere.
	*
	* @param {Sphere} sphere - The sphere to intersect.
	* @return {boolean} Whether this ray intersects with the given sphere or not.
	*/
	intersectsSphere(sphere) {
		if (sphere.radius < 0) return false;
		return this.distanceSqToPoint(sphere.center) <= sphere.radius * sphere.radius;
	}
	/**
	* Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
	* does not intersect with the plane.
	*
	* @param {Plane} plane - The plane to compute the distance to.
	* @return {?number} The distance from the ray's origin to the plane, or `null` if there is no intersection.
	*/
	distanceToPlane(plane) {
		const denominator = plane.normal.dot(this.direction);
		if (denominator === 0) {
			if (plane.distanceToPoint(this.origin) === 0) return 0;
			return null;
		}
		const t = -(this.origin.dot(plane.normal) + plane.constant) / denominator;
		return t >= 0 ? t : null;
	}
	/**
	* Intersects this ray with the given plane, returning the intersection
	* point or `null` if there is no intersection.
	*
	* @param {Plane} plane - The plane to intersect.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {?Vector3} The intersection point.
	*/
	intersectPlane(plane, target) {
		const t = this.distanceToPlane(plane);
		if (t === null) return null;
		return this.at(t, target);
	}
	/**
	* Returns `true` if this ray intersects with the given plane.
	*
	* @param {Plane} plane - The plane to intersect.
	* @return {boolean} Whether this ray intersects with the given plane or not.
	*/
	intersectsPlane(plane) {
		const distToPoint = plane.distanceToPoint(this.origin);
		if (distToPoint === 0) return true;
		if (plane.normal.dot(this.direction) * distToPoint < 0) return true;
		return false;
	}
	/**
	* Intersects this ray with the given bounding box, returning the intersection
	* point or `null` if there is no intersection.
	*
	* @param {Box3} box - The box to intersect.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {?Vector3} The intersection point.
	*/
	intersectBox(box, target) {
		let tmin, tmax, tymin, tymax, tzmin, tzmax;
		const invdirx = 1 / this.direction.x, invdiry = 1 / this.direction.y, invdirz = 1 / this.direction.z;
		const origin = this.origin;
		if (invdirx >= 0) {
			tmin = (box.min.x - origin.x) * invdirx;
			tmax = (box.max.x - origin.x) * invdirx;
		} else {
			tmin = (box.max.x - origin.x) * invdirx;
			tmax = (box.min.x - origin.x) * invdirx;
		}
		if (invdiry >= 0) {
			tymin = (box.min.y - origin.y) * invdiry;
			tymax = (box.max.y - origin.y) * invdiry;
		} else {
			tymin = (box.max.y - origin.y) * invdiry;
			tymax = (box.min.y - origin.y) * invdiry;
		}
		if (tmin > tymax || tymin > tmax) return null;
		if (tymin > tmin || isNaN(tmin)) tmin = tymin;
		if (tymax < tmax || isNaN(tmax)) tmax = tymax;
		if (invdirz >= 0) {
			tzmin = (box.min.z - origin.z) * invdirz;
			tzmax = (box.max.z - origin.z) * invdirz;
		} else {
			tzmin = (box.max.z - origin.z) * invdirz;
			tzmax = (box.min.z - origin.z) * invdirz;
		}
		if (tmin > tzmax || tzmin > tmax) return null;
		if (tzmin > tmin || tmin !== tmin) tmin = tzmin;
		if (tzmax < tmax || tmax !== tmax) tmax = tzmax;
		if (tmax < 0) return null;
		return this.at(tmin >= 0 ? tmin : tmax, target);
	}
	/**
	* Returns `true` if this ray intersects with the given box.
	*
	* @param {Box3} box - The box to intersect.
	* @return {boolean} Whether this ray intersects with the given box or not.
	*/
	intersectsBox(box) {
		return this.intersectBox(box, _vector$7) !== null;
	}
	/**
	* Intersects this ray with the given triangle, returning the intersection
	* point or `null` if there is no intersection.
	*
	* @param {Vector3} a - The first vertex of the triangle.
	* @param {Vector3} b - The second vertex of the triangle.
	* @param {Vector3} c - The third vertex of the triangle.
	* @param {boolean} backfaceCulling - Whether to use backface culling or not.
	* @param {Vector3} target - The target vector that is used to store the method's result.
	* @return {?Vector3} The intersection point.
	*/
	intersectTriangle(a, b, c, backfaceCulling, target) {
		const origin = this.origin;
		const direction = this.direction;
		const dx = direction.x;
		const dy = direction.y;
		const dz = direction.z;
		const aox = a.x - origin.x, aoy = a.y - origin.y, aoz = a.z - origin.z;
		const box = b.x - origin.x, boy = b.y - origin.y, boz = b.z - origin.z;
		const cox = c.x - origin.x, coy = c.y - origin.y, coz = c.z - origin.z;
		const adx = Math.abs(dx), ady = Math.abs(dy), adz = Math.abs(dz);
		let dkx, dky, dkz;
		let akx, aky, akz, bkx, bky, bkz, ckx, cky, ckz;
		if (adx >= ady && adx >= adz) {
			dkz = dx;
			akz = aox;
			bkz = box;
			ckz = cox;
			if (dx >= 0) {
				dkx = dy;
				dky = dz;
				akx = aoy;
				aky = aoz;
				bkx = boy;
				bky = boz;
				ckx = coy;
				cky = coz;
			} else {
				dkx = dz;
				dky = dy;
				akx = aoz;
				aky = aoy;
				bkx = boz;
				bky = boy;
				ckx = coz;
				cky = coy;
			}
		} else if (ady >= adz) {
			dkz = dy;
			akz = aoy;
			bkz = boy;
			ckz = coy;
			if (dy >= 0) {
				dkx = dz;
				dky = dx;
				akx = aoz;
				aky = aox;
				bkx = boz;
				bky = box;
				ckx = coz;
				cky = cox;
			} else {
				dkx = dx;
				dky = dz;
				akx = aox;
				aky = aoz;
				bkx = box;
				bky = boz;
				ckx = cox;
				cky = coz;
			}
		} else {
			dkz = dz;
			akz = aoz;
			bkz = boz;
			ckz = coz;
			if (dz >= 0) {
				dkx = dx;
				dky = dy;
				akx = aox;
				aky = aoy;
				bkx = box;
				bky = boy;
				ckx = cox;
				cky = coy;
			} else {
				dkx = dy;
				dky = dx;
				akx = aoy;
				aky = aox;
				bkx = boy;
				bky = box;
				ckx = coy;
				cky = cox;
			}
		}
		if (dkz === 0) return null;
		const sx = dkx / dkz, sy = dky / dkz, sz = 1 / dkz;
		const ax = akx - sx * akz, ay = aky - sy * akz;
		const bx = bkx - sx * bkz, by = bky - sy * bkz;
		const cx = ckx - sx * ckz, cy = cky - sy * ckz;
		const u = cx * by - cy * bx;
		const v = ax * cy - ay * cx;
		const w = bx * ay - by * ax;
		if (backfaceCulling) {
			if (u < 0 || v < 0 || w < 0) return null;
		} else if ((u < 0 || v < 0 || w < 0) && (u > 0 || v > 0 || w > 0)) return null;
		const det = u + v + w;
		if (det === 0) return null;
		const tScaled = sz * (u * akz + v * bkz + w * ckz);
		if (det > 0 ? tScaled < 0 : tScaled > 0) return null;
		return this.at(tScaled / det, target);
	}
	/**
	* Transforms this ray with the given 4x4 transformation matrix.
	*
	* @param {Matrix4} matrix4 - The transformation matrix.
	* @return {Ray} A reference to this ray.
	*/
	applyMatrix4(matrix4) {
		this.origin.applyMatrix4(matrix4);
		this.direction.transformDirection(matrix4);
		return this;
	}
	/**
	* Returns `true` if this ray is equal with the given one.
	*
	* @param {Ray} ray - The ray to test for equality.
	* @return {boolean} Whether this ray is equal with the given one.
	*/
	equals(ray) {
		return ray.origin.equals(this.origin) && ray.direction.equals(this.direction);
	}
	/**
	* Returns a new ray with copied values from this instance.
	*
	* @return {Ray} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
};
/**
* A material for drawing geometries in a simple shaded (flat or wireframe) way.
*
* This material is not affected by lights.
*
* @augments Material
* @demo scenes/material-browser.html#MeshBasicMaterial
*/
var MeshBasicMaterial = class extends Material {
	/**
	* Constructs a new mesh basic material.
	*
	* @param {Object} [parameters] - An object with one or more properties
	* defining the material's appearance. Any property of the material
	* (including any property from inherited materials) can be passed
	* in here. Color values can be passed any type of value accepted
	* by {@link Color#set}.
	*/
	constructor(parameters) {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isMeshBasicMaterial = true;
		this.type = "MeshBasicMaterial";
		/**
		* Color of the material.
		*
		* @type {Color}
		* @default (1,1,1)
		*/
		this.color = new Color(0xffffff);
		/**
		* The color map. May optionally include an alpha channel, typically combined
		* with {@link Material#transparent} or {@link Material#alphaTest}. The texture map
		* color is modulated by the diffuse `color`.
		*
		* `map` represents color data, and the texture must be assigned a
		* {@link Texture#colorSpace}. Most `map` textures set
		* `texture.colorSpace = SRGBColorSpace`.
		*
		* @type {?Texture}
		* @default null
		*/
		this.map = null;
		/**
		* The light map. Uses `uv` by default, set {@link Texture#channel} to use
		* a different set of UVs.
		*
		* `lightMap` represents pre-baked illuminance data, and the texture must be assigned
		* a {@link Texture#colorSpace}. Most `lightMap` textures set
		* `texture.colorSpace = LinearSRGBColorSpace` and use float-type formats
		* such as `.exr` or `.hdr`.
		*
		* @type {?Texture}
		* @default null
		*/
		this.lightMap = null;
		/**
		* Intensity of the baked light.
		*
		* @type {number}
		* @default 1
		*/
		this.lightMapIntensity = 1;
		/**
		* The red channel of this texture is used as the ambient occlusion map,
		* where `0` fully occludes ambient light and `1` does not occlude it.
		* Uses `uv` by default, set {@link Texture#channel} to use a different
		* set of UVs.
		*
		* `aoMap` represents non-color data. Any texture assigned must have
		* `texture.colorSpace = NoColorSpace` (default).
		*
		* @type {?Texture}
		* @default null
		*/
		this.aoMap = null;
		/**
		* Intensity of the ambient occlusion effect. Range is `[0,1]`, where `0`
		* disables ambient occlusion and `1` applies the AO map at full strength.
		*
		* @type {number}
		* @default 1
		*/
		this.aoMapIntensity = 1;
		/**
		* The red channel of this texture is used as a scalar strength that affects
		* how much of the environment map affects the surface.
		*
		* `specularMap` represents color data, and the texture must be assigned a
		* {@link Texture#colorSpace}. Most `specularMap` textures set
		* `texture.colorSpace = SRGBColorSpace`.
		*
		* @type {?Texture}
		* @default null
		*/
		this.specularMap = null;
		/**
		* The alpha map is a grayscale texture that controls the opacity across the
		* surface (black: fully transparent; white: fully opaque).
		*
		* Only the color of the texture is used, ignoring the alpha channel if one
		* exists. For RGB and RGBA textures, the renderer will use the green channel
		* when sampling this texture due to the extra bit of precision provided for
		* green in DXT-compressed and uncompressed RGB 565 formats. Luminance-only and
		* luminance/alpha textures will also still work as expected.
		*
		* `alphaMap` represents non-color data. Any texture assigned must have
		* `texture.colorSpace = NoColorSpace` (default).
		*
		* @type {?Texture}
		* @default null
		*/
		this.alphaMap = null;
		/**
		* The environment map.
		*
		* `envMap` represents luminance data, and the texture must be assigned
		* a {@link Texture#colorSpace}. Most `envMap` textures set
		* `texture.colorSpace = LinearSRGBColorSpace` and use float-type formats
		* such as `.exr` or `.hdr`.
		*
		* @type {?Texture}
		* @default null
		*/
		this.envMap = null;
		/**
		* The rotation of the environment map in radians.
		*
		* @type {Euler}
		* @default (0,0,0)
		*/
		this.envMapRotation = new Euler();
		/**
		* How to combine the result of the surface's color with the environment map, if any.
		*
		* When set to `MixOperation`, the {@link MeshBasicMaterial#reflectivity} is used to
		* blend between the two colors.
		*
		* @type {(MultiplyOperation|MixOperation|AddOperation)}
		* @default MultiplyOperation
		*/
		this.combine = 0;
		/**
		* How much the environment map affects the surface.
		* The valid range is between `0` (no reflections) and `1` (full reflections).
		*
		* @type {number}
		* @default 1
		*/
		this.reflectivity = 1;
		/**
		* The index of refraction (IOR) of air (approximately 1) divided by the
		* index of refraction of the material. It is used with environment mapping
		* modes {@link CubeRefractionMapping} and {@link EquirectangularRefractionMapping}.
		* The refraction ratio should not exceed `1`.
		*
		* @type {number}
		* @default 0.98
		*/
		this.refractionRatio = .98;
		/**
		* Renders the geometry as a wireframe.
		*
		* @type {boolean}
		* @default false
		*/
		this.wireframe = false;
		/**
		* Controls the thickness of the wireframe.
		*
		* Can only be used with {@link SVGRenderer}.
		*
		* @type {number}
		* @default 1
		*/
		this.wireframeLinewidth = 1;
		/**
		* Defines appearance of wireframe ends.
		*
		* Can only be used with {@link SVGRenderer}.
		*
		* @type {('round'|'bevel'|'miter')}
		* @default 'round'
		*/
		this.wireframeLinecap = "round";
		/**
		* Defines appearance of wireframe joints.
		*
		* Can only be used with {@link SVGRenderer}.
		*
		* @type {('round'|'bevel'|'miter')}
		* @default 'round'
		*/
		this.wireframeLinejoin = "round";
		/**
		* Whether the material is affected by fog or not.
		*
		* @type {boolean}
		* @default true
		*/
		this.fog = true;
		this.setValues(parameters);
	}
	copy(source) {
		super.copy(source);
		this.color.copy(source.color);
		this.map = source.map;
		this.lightMap = source.lightMap;
		this.lightMapIntensity = source.lightMapIntensity;
		this.aoMap = source.aoMap;
		this.aoMapIntensity = source.aoMapIntensity;
		this.specularMap = source.specularMap;
		this.alphaMap = source.alphaMap;
		this.envMap = source.envMap;
		this.envMapRotation.copy(source.envMapRotation);
		this.combine = source.combine;
		this.reflectivity = source.reflectivity;
		this.refractionRatio = source.refractionRatio;
		this.wireframe = source.wireframe;
		this.wireframeLinewidth = source.wireframeLinewidth;
		this.wireframeLinecap = source.wireframeLinecap;
		this.wireframeLinejoin = source.wireframeLinejoin;
		this.fog = source.fog;
		return this;
	}
};
const _inverseMatrix$3 = /*@__PURE__*/ new Matrix4();
const _ray$3 = /*@__PURE__*/ new Ray();
const _sphere$6 = /*@__PURE__*/ new Sphere();
const _sphereHitAt = /*@__PURE__*/ new Vector3();
const _vA = /*@__PURE__*/ new Vector3();
const _vB = /*@__PURE__*/ new Vector3();
const _vC = /*@__PURE__*/ new Vector3();
const _nA = /*@__PURE__*/ new Vector3();
const _nB = /*@__PURE__*/ new Vector3();
const _nC = /*@__PURE__*/ new Vector3();
const _uvA = /*@__PURE__*/ new Vector2();
const _uvB = /*@__PURE__*/ new Vector2();
const _uvC = /*@__PURE__*/ new Vector2();
const _tempA = /*@__PURE__*/ new Vector4();
const _morphA = /*@__PURE__*/ new Vector4();
const _intersectionPoint = /*@__PURE__*/ new Vector3();
const _intersectionPointWorld = /*@__PURE__*/ new Vector3();
/**
* Class representing triangular polygon mesh based objects.
*
* ```js
* const geometry = new THREE.BoxGeometry( 1, 1, 1 );
* const material = new THREE.MeshBasicMaterial( { color: 0xffff00 } );
* const mesh = new THREE.Mesh( geometry, material );
* scene.add( mesh );
* ```
*
* @augments Object3D
*/
var Mesh = class extends Object3D {
	/**
	* Constructs a new mesh.
	*
	* @param {BufferGeometry} [geometry] - The mesh geometry.
	* @param {Material|Array<Material>} [material] - The mesh material.
	*/
	constructor(geometry = new BufferGeometry(), material = new MeshBasicMaterial()) {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isMesh = true;
		this.type = "Mesh";
		/**
		* The mesh geometry.
		*
		* @type {BufferGeometry}
		*/
		this.geometry = geometry;
		/**
		* The mesh material.
		*
		* @type {Material|Array<Material>}
		* @default MeshBasicMaterial
		*/
		this.material = material;
		/**
		* A dictionary representing the morph targets in the geometry. The key is the
		* morph targets name, the value its attribute index. This member is `undefined`
		* by default and only set when morph targets are detected in the geometry.
		*
		* @type {Object<string,number>|undefined}
		* @default undefined
		*/
		this.morphTargetDictionary = void 0;
		/**
		* An array of weights typically in the range `[0,1]` that specify how much of the morph
		* is applied. This member is `undefined` by default and only set when morph targets are
		* detected in the geometry.
		*
		* @type {Array<number>|undefined}
		* @default undefined
		*/
		this.morphTargetInfluences = void 0;
		/**
		* The number of instances of this mesh.
		* Can only be used with {@link WebGPURenderer}.
		*
		* @type {number}
		* @default 1
		*/
		this.count = 1;
		this.updateMorphTargets();
	}
	copy(source, recursive) {
		super.copy(source, recursive);
		if (source.morphTargetInfluences !== void 0) this.morphTargetInfluences = source.morphTargetInfluences.slice();
		else this.morphTargetInfluences = void 0;
		if (source.morphTargetDictionary !== void 0) this.morphTargetDictionary = Object.assign({}, source.morphTargetDictionary);
		else this.morphTargetDictionary = void 0;
		this.material = Array.isArray(source.material) ? source.material.slice() : source.material;
		this.geometry = source.geometry;
		this.count = source.count;
		return this;
	}
	/**
	* Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
	* to make sure existing morph targets can influence this 3D object.
	*/
	updateMorphTargets() {
		const morphAttributes = this.geometry.morphAttributes;
		const keys = Object.keys(morphAttributes);
		if (keys.length > 0) {
			const morphAttribute = morphAttributes[keys[0]];
			if (morphAttribute !== void 0) {
				this.morphTargetInfluences = [];
				this.morphTargetDictionary = {};
				for (let m = 0, ml = morphAttribute.length; m < ml; m++) {
					const name = morphAttribute[m].name || String(m);
					this.morphTargetInfluences.push(0);
					this.morphTargetDictionary[name] = m;
				}
			}
		}
	}
	/**
	* Returns the local-space position of the vertex at the given index, taking into
	* account the current animation state of both morph targets and skinning.
	*
	* @param {number} index - The vertex index.
	* @param {Vector3} target - The target object that is used to store the method's result.
	* @return {Vector3} The vertex position in local space.
	*/
	getVertexPosition(index, target) {
		return this.getVertexAttribute("position", index, target);
	}
	/**
	* Returns the local-space value of the given vertex attribute at the given index,
	* taking into account the current animation state of both morph targets and skinning.
	*
	* @param {string} name - The attribute name.
	* @param {number} index - The vertex index.
	* @param {Vector2|Vector3|Vector4} target - The target object that is used to store the method's result.
	* @return {Vector2|Vector3|Vector4} The vertex attribute value in local space.
	*/
	getVertexAttribute(name, index, target) {
		const geometry = this.geometry;
		const attribute = geometry.attributes[name];
		const morphAttribute = geometry.morphAttributes[name];
		const morphTargetsRelative = geometry.morphTargetsRelative;
		target.fromBufferAttribute(attribute, index);
		const morphInfluences = this.morphTargetInfluences;
		if (morphAttribute && morphInfluences) {
			_morphA.setScalar(0);
			for (let i = 0, il = morphAttribute.length; i < il; i++) {
				const influence = morphInfluences[i];
				if (influence === 0) continue;
				_tempA.fromBufferAttribute(morphAttribute[i], index);
				if (morphTargetsRelative) _morphA.addScaledVector(_tempA, influence);
				else _morphA.addScaledVector(_tempA.sub(target), influence);
			}
			target.add(_morphA);
		}
		return target;
	}
	/**
	* Returns `true` if this mesh intersects the given frustum.
	*
	* @param {Frustum|FrustumArray} frustum - The frustum to test.
	* @return {boolean} Whether this mesh intersects the given frustum or not.
	*/
	intersectsFrustum(frustum) {
		return frustum.intersectsObject(this);
	}
	/**
	* Computes intersection points between a casted ray and this mesh.
	*
	* @param {Raycaster} raycaster - The raycaster.
	* @param {Array<Object>} intersects - The target array that holds the intersection points.
	*/
	raycast(raycaster, intersects) {
		const geometry = this.geometry;
		const material = this.material;
		const matrixWorld = this.matrixWorld;
		if (material === void 0) return;
		if (geometry.boundingSphere === null) geometry.computeBoundingSphere();
		_sphere$6.copy(geometry.boundingSphere);
		_sphere$6.applyMatrix4(matrixWorld);
		_ray$3.copy(raycaster.ray).recast(raycaster.near);
		if (_sphere$6.containsPoint(_ray$3.origin) === false) {
			if (_ray$3.intersectSphere(_sphere$6, _sphereHitAt) === null) return;
			if (_ray$3.origin.distanceToSquared(_sphereHitAt) > (raycaster.far - raycaster.near) ** 2) return;
		}
		_inverseMatrix$3.copy(matrixWorld).invert();
		_ray$3.copy(raycaster.ray).applyMatrix4(_inverseMatrix$3);
		if (geometry.boundingBox !== null) {
			if (_ray$3.intersectsBox(geometry.boundingBox) === false) return;
		}
		this._computeIntersections(raycaster, intersects, _ray$3);
	}
	_computeIntersections(raycaster, intersects, rayLocalSpace) {
		let intersection;
		const geometry = this.geometry;
		const material = this.material;
		const index = geometry.index;
		const position = geometry.attributes.position;
		const uv = geometry.attributes.uv;
		const uv1 = geometry.attributes.uv1;
		const normal = geometry.attributes.normal;
		const groups = geometry.groups;
		const drawRange = geometry.drawRange;
		if (index !== null) {
			if (Array.isArray(material)) for (let i = 0, il = groups.length; i < il; i++) {
				const group = groups[i];
				const groupMaterial = material[group.materialIndex];
				const start = Math.max(group.start, drawRange.start);
				const end = Math.min(index.count, Math.min(group.start + group.count, drawRange.start + drawRange.count));
				for (let j = start, jl = end; j < jl; j += 3) {
					const a = index.getX(j);
					const b = index.getX(j + 1);
					const c = index.getX(j + 2);
					intersection = checkGeometryIntersection(this, groupMaterial, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
					if (intersection) {
						intersection.faceIndex = Math.floor(j / 3);
						intersection.face.materialIndex = group.materialIndex;
						intersects.push(intersection);
					}
				}
			}
			else {
				const start = Math.max(0, drawRange.start);
				const end = Math.min(index.count, drawRange.start + drawRange.count);
				for (let i = start, il = end; i < il; i += 3) {
					const a = index.getX(i);
					const b = index.getX(i + 1);
					const c = index.getX(i + 2);
					intersection = checkGeometryIntersection(this, material, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
					if (intersection) {
						intersection.faceIndex = Math.floor(i / 3);
						intersects.push(intersection);
					}
				}
			}
		} else if (position !== void 0) {
			if (Array.isArray(material)) for (let i = 0, il = groups.length; i < il; i++) {
				const group = groups[i];
				const groupMaterial = material[group.materialIndex];
				const start = Math.max(group.start, drawRange.start);
				const end = Math.min(position.count, Math.min(group.start + group.count, drawRange.start + drawRange.count));
				for (let j = start, jl = end; j < jl; j += 3) {
					const a = j;
					const b = j + 1;
					const c = j + 2;
					intersection = checkGeometryIntersection(this, groupMaterial, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
					if (intersection) {
						intersection.faceIndex = Math.floor(j / 3);
						intersection.face.materialIndex = group.materialIndex;
						intersects.push(intersection);
					}
				}
			}
			else {
				const start = Math.max(0, drawRange.start);
				const end = Math.min(position.count, drawRange.start + drawRange.count);
				for (let i = start, il = end; i < il; i += 3) {
					const a = i;
					const b = i + 1;
					const c = i + 2;
					intersection = checkGeometryIntersection(this, material, raycaster, rayLocalSpace, uv, uv1, normal, a, b, c);
					if (intersection) {
						intersection.faceIndex = Math.floor(i / 3);
						intersects.push(intersection);
					}
				}
			}
		}
	}
};
function checkIntersection$1(object, material, raycaster, ray, pA, pB, pC, point) {
	let intersect;
	if (material.side === 1) intersect = ray.intersectTriangle(pC, pB, pA, true, point);
	else intersect = ray.intersectTriangle(pA, pB, pC, material.side === 0, point);
	if (intersect === null) return null;
	_intersectionPointWorld.copy(point);
	_intersectionPointWorld.applyMatrix4(object.matrixWorld);
	const distance = raycaster.ray.origin.distanceTo(_intersectionPointWorld);
	if (distance < raycaster.near || distance > raycaster.far) return null;
	return {
		distance,
		point: _intersectionPointWorld.clone(),
		object
	};
}
function checkGeometryIntersection(object, material, raycaster, ray, uv, uv1, normal, a, b, c) {
	object.getVertexAttribute("position", a, _vA);
	object.getVertexAttribute("position", b, _vB);
	object.getVertexAttribute("position", c, _vC);
	const intersection = checkIntersection$1(object, material, raycaster, ray, _vA, _vB, _vC, _intersectionPoint);
	if (intersection) {
		const barycoord = new Vector3();
		Triangle.getBarycoord(_intersectionPoint, _vA, _vB, _vC, barycoord);
		if (uv) {
			object.getVertexAttribute("uv", a, _uvA);
			object.getVertexAttribute("uv", b, _uvB);
			object.getVertexAttribute("uv", c, _uvC);
			intersection.uv = new Vector2().addScaledVector(_uvA, barycoord.x).addScaledVector(_uvB, barycoord.y).addScaledVector(_uvC, barycoord.z);
		}
		if (uv1) {
			object.getVertexAttribute("uv1", a, _uvA);
			object.getVertexAttribute("uv1", b, _uvB);
			object.getVertexAttribute("uv1", c, _uvC);
			intersection.uv1 = new Vector2().addScaledVector(_uvA, barycoord.x).addScaledVector(_uvB, barycoord.y).addScaledVector(_uvC, barycoord.z);
		}
		if (normal) {
			object.getVertexAttribute("normal", a, _nA);
			object.getVertexAttribute("normal", b, _nB);
			object.getVertexAttribute("normal", c, _nC);
			intersection.normal = new Vector3().addScaledVector(_nA, barycoord.x).addScaledVector(_nB, barycoord.y).addScaledVector(_nC, barycoord.z);
			if (intersection.normal.dot(ray.direction) > 0) intersection.normal.multiplyScalar(-1);
		}
		const face = {
			a,
			b,
			c,
			normal: new Vector3(),
			materialIndex: 0
		};
		Triangle.getNormal(_vA, _vB, _vC, face.normal);
		intersection.face = face;
		intersection.barycoord = barycoord;
	}
	return intersection;
}
/**
* Creates a texture directly from raw buffer data.
*
* The interpretation of the data depends on type and format: If the type is
* `UnsignedByteType`, a `Uint8Array` will be useful for addressing the
* texel data. If the format is `RGBAFormat`, data needs four values for
* one texel; Red, Green, Blue and Alpha (typically the opacity).
*
* @augments Texture
*/
var DataTexture = class extends Texture {
	/**
	* Constructs a new data texture.
	*
	* @param {?TypedArray} [data=null] - The buffer data.
	* @param {number} [width=1] - The width of the texture.
	* @param {number} [height=1] - The height of the texture.
	* @param {number} [format=RGBAFormat] - The texture format.
	* @param {number} [type=UnsignedByteType] - The texture type.
	* @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
	* @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
	* @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
	* @param {number} [magFilter=NearestFilter] - The mag filter value.
	* @param {number} [minFilter=NearestFilter] - The min filter value.
	* @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
	* @param {string} [colorSpace=NoColorSpace] - The color space.
	*/
	constructor(data = null, width = 1, height = 1, format, type, mapping, wrapS, wrapT, magFilter = NearestFilter, minFilter = NearestFilter, anisotropy, colorSpace) {
		super(null, mapping, wrapS, wrapT, magFilter, minFilter, format, type, anisotropy, colorSpace);
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isDataTexture = true;
		/**
		* The image definition of a data texture.
		*
		* @type {{data:TypedArray,width:number,height:number}}
		*/
		this.image = {
			data,
			width,
			height
		};
		/**
		* Whether to generate mipmaps (if possible) for a texture.
		*
		* Overwritten and set to `false` by default.
		*
		* @type {boolean}
		* @default false
		*/
		this.generateMipmaps = false;
		/**
		* If set to `true`, the texture is flipped along the vertical axis when
		* uploaded to the GPU.
		*
		* Overwritten and set to `false` by default.
		*
		* @type {boolean}
		* @default false
		*/
		this.flipY = false;
		/**
		* Specifies the alignment requirements for the start of each pixel row in memory.
		*
		* Overwritten and set to `1` by default.
		*
		* @type {number}
		* @default 1
		*/
		this.unpackAlignment = 1;
	}
};
/**
* An instanced version of a buffer attribute.
*
* @augments BufferAttribute
*/
var InstancedBufferAttribute = class extends BufferAttribute {
	/**
	* Constructs a new instanced buffer attribute.
	*
	* @param {TypedArray} array - The array holding the attribute data.
	* @param {number} itemSize - The item size.
	* @param {boolean} [normalized=false] - Whether the data are normalized or not.
	* @param {number} [meshPerAttribute=1] - How often a value of this buffer attribute should be repeated.
	*/
	constructor(array, itemSize, normalized, meshPerAttribute = 1) {
		super(array, itemSize, normalized);
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isInstancedBufferAttribute = true;
		/**
		* Defines how often a value of this buffer attribute should be repeated. A
		* value of one means that each value of the instanced attribute is used for
		* a single instance. A value of two means that each value is used for two
		* consecutive instances (and so on).
		*
		* @type {number}
		* @default 1
		*/
		this.meshPerAttribute = meshPerAttribute;
	}
	copy(source) {
		super.copy(source);
		this.meshPerAttribute = source.meshPerAttribute;
		return this;
	}
	toJSON() {
		const data = super.toJSON();
		data.meshPerAttribute = this.meshPerAttribute;
		data.isInstancedBufferAttribute = true;
		return data;
	}
};
const _instanceLocalMatrix = /*@__PURE__*/ new Matrix4();
const _instanceWorldMatrix = /*@__PURE__*/ new Matrix4();
const _instanceIntersects = [];
const _box3 = /*@__PURE__*/ new Box3();
const _identity = /*@__PURE__*/ new Matrix4();
const _mesh$1 = /*@__PURE__*/ new Mesh();
const _sphere$4 = /*@__PURE__*/ new Sphere();
/**
* A special version of a mesh with instanced rendering support. Use
* this class if you have to render a large number of objects with the same
* geometry and material(s) but with different world transformations. The usage
* of 'InstancedMesh' will help you to reduce the number of draw calls and thus
* improve the overall rendering performance in your application.
*
* @augments Mesh
*/
var InstancedMesh = class extends Mesh {
	/**
	* Constructs a new instanced mesh.
	*
	* @param {BufferGeometry} [geometry] - The mesh geometry.
	* @param {Material|Array<Material>} [material] - The mesh material.
	* @param {number} count - The number of instances.
	*/
	constructor(geometry, material, count) {
		super(geometry, material);
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isInstancedMesh = true;
		/**
		* Represents the local transformation of all instances. You have to set its
		* {@link BufferAttribute#needsUpdate} flag to true if you modify instanced data
		* via {@link InstancedMesh#setMatrixAt}.
		*
		* @type {InstancedBufferAttribute}
		*/
		this.instanceMatrix = new InstancedBufferAttribute(new Float32Array(count * 16), 16);
		/**
		* Represents the color of all instances. You have to set its
		* {@link BufferAttribute#needsUpdate} flag to true if you modify instanced data
		* via {@link InstancedMesh#setColorAt}.
		*
		* @type {?InstancedBufferAttribute}
		* @default null
		*/
		this.instanceColor = null;
		/**
		* Represents the morph target weights of all instances. You have to set its
		* {@link Texture#needsUpdate} flag to true if you modify instanced data
		* via {@link InstancedMesh#setMorphAt}.
		*
		* @type {?DataTexture}
		* @default null
		*/
		this.morphTexture = null;
		/**
		* A texture holding the morph target weights of the previous frame.
		* Required for computing velocity.
		*
		* @type {?DataTexture}
		* @default null
		*/
		this.previousMorphTexture = null;
		/**
		* The number of instances to render. It can be lowered at runtime but must not
		* exceed the instance count passed to the constructor.
		*
		* @type {number}
		*/
		this.count = count;
		/**
		* The bounding box of the instanced mesh. Can be computed via {@link InstancedMesh#computeBoundingBox}.
		*
		* @type {?Box3}
		* @default null
		*/
		this.boundingBox = null;
		/**
		* The bounding sphere of the instanced mesh. Can be computed via {@link InstancedMesh#computeBoundingSphere}.
		*
		* @type {?Sphere}
		* @default null
		*/
		this.boundingSphere = null;
		for (let i = 0; i < count; i++) this.setMatrixAt(i, _identity);
	}
	/**
	* Computes the bounding box of the instanced mesh, and updates {@link InstancedMesh#boundingBox}.
	* The bounding box is not automatically computed by the engine; this method must be called by your app.
	* You may need to recompute the bounding box if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
	*/
	computeBoundingBox() {
		const geometry = this.geometry;
		const count = this.count;
		if (this.boundingBox === null) this.boundingBox = new Box3();
		if (geometry.boundingBox === null) geometry.computeBoundingBox();
		this.boundingBox.makeEmpty();
		for (let i = 0; i < count; i++) {
			this.getMatrixAt(i, _instanceLocalMatrix);
			_box3.copy(geometry.boundingBox).applyMatrix4(_instanceLocalMatrix);
			this.boundingBox.union(_box3);
		}
	}
	/**
	* Computes the bounding sphere of the instanced mesh, and updates {@link InstancedMesh#boundingSphere}
	* The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
	* You may need to recompute the bounding sphere if an instance is transformed via {@link InstancedMesh#setMatrixAt}.
	*/
	computeBoundingSphere() {
		const geometry = this.geometry;
		const count = this.count;
		if (this.boundingSphere === null) this.boundingSphere = new Sphere();
		if (geometry.boundingSphere === null) geometry.computeBoundingSphere();
		this.boundingSphere.makeEmpty();
		for (let i = 0; i < count; i++) {
			this.getMatrixAt(i, _instanceLocalMatrix);
			_sphere$4.copy(geometry.boundingSphere).applyMatrix4(_instanceLocalMatrix);
			this.boundingSphere.union(_sphere$4);
		}
	}
	copy(source, recursive) {
		super.copy(source, recursive);
		this.instanceMatrix.copy(source.instanceMatrix);
		this.morphTexture = source.morphTexture !== null ? source.morphTexture.clone() : null;
		this.instanceColor = source.instanceColor !== null ? source.instanceColor.clone() : null;
		this.count = source.count;
		this.boundingBox = source.boundingBox !== null ? source.boundingBox.clone() : null;
		this.boundingSphere = source.boundingSphere !== null ? source.boundingSphere.clone() : null;
		return this;
	}
	/**
	* Gets the color of the defined instance.
	*
	* @param {number} index - The instance index.
	* @param {Color} color - The target object that is used to store the method's result.
	* @return {Color} A reference to the target color.
	*/
	getColorAt(index, color) {
		if (this.instanceColor === null) return color.setRGB(1, 1, 1);
		else return color.fromArray(this.instanceColor.array, index * 3);
	}
	/**
	* Gets the local transformation matrix of the defined instance.
	*
	* @param {number} index - The instance index.
	* @param {Matrix4} matrix - The target object that is used to store the method's result.
	* @return {Matrix4} A reference to the target matrix.
	*/
	getMatrixAt(index, matrix) {
		return matrix.fromArray(this.instanceMatrix.array, index * 16);
	}
	/**
	* Gets the morph target weights of the defined instance.
	*
	* @param {number} index - The instance index.
	* @param {Mesh} object - The target object that is used to store the method's result.
	*/
	getMorphAt(index, object) {
		const objectInfluences = object.morphTargetInfluences;
		const array = this.morphTexture.source.data.data;
		const dataIndex = index * (objectInfluences.length + 1) + 1;
		for (let i = 0; i < objectInfluences.length; i++) objectInfluences[i] = array[dataIndex + i];
	}
	raycast(raycaster, intersects) {
		const matrixWorld = this.matrixWorld;
		const raycastTimes = this.count;
		_mesh$1.geometry = this.geometry;
		_mesh$1.material = this.material;
		if (_mesh$1.material === void 0) return;
		if (this.boundingSphere === null) this.computeBoundingSphere();
		_sphere$4.copy(this.boundingSphere);
		_sphere$4.applyMatrix4(matrixWorld);
		if (raycaster.ray.intersectsSphere(_sphere$4) === false) return;
		for (let instanceId = 0; instanceId < raycastTimes; instanceId++) {
			this.getMatrixAt(instanceId, _instanceLocalMatrix);
			_instanceWorldMatrix.multiplyMatrices(matrixWorld, _instanceLocalMatrix);
			_mesh$1.matrixWorld = _instanceWorldMatrix;
			_mesh$1.raycast(raycaster, _instanceIntersects);
			for (let i = 0, l = _instanceIntersects.length; i < l; i++) {
				const intersect = _instanceIntersects[i];
				intersect.instanceId = instanceId;
				intersect.object = this;
				intersects.push(intersect);
			}
			_instanceIntersects.length = 0;
		}
	}
	/**
	* Sets the given color to the defined instance. Make sure you set the `needsUpdate` flag of
	* {@link InstancedMesh#instanceColor} to `true` after updating all the colors.
	*
	* @param {number} index - The instance index.
	* @param {Color} color - The instance color.
	* @return {InstancedMesh} A reference to this instanced mesh.
	*/
	setColorAt(index, color) {
		if (this.instanceColor === null) this.instanceColor = new InstancedBufferAttribute(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3);
		color.toArray(this.instanceColor.array, index * 3);
		return this;
	}
	/**
	* Sets the given local transformation matrix to the defined instance. Make sure you set the `needsUpdate` flag of
	* {@link InstancedMesh#instanceMatrix} to `true` after updating all the matrices.
	*
	* @param {number} index - The instance index.
	* @param {Matrix4} matrix - The local transformation.
	* @return {InstancedMesh} A reference to this instanced mesh.
	*/
	setMatrixAt(index, matrix) {
		matrix.toArray(this.instanceMatrix.array, index * 16);
		return this;
	}
	/**
	* Sets the morph target weights to the defined instance. Make sure you set the `needsUpdate` flag of
	* {@link InstancedMesh#morphTexture} to `true` after updating all the influences.
	*
	* @param {number} index - The instance index.
	* @param {Mesh} object -  A mesh which `morphTargetInfluences` property containing the morph target weights
	* of a single instance.
	* @return {InstancedMesh} A reference to this instanced mesh.
	*/
	setMorphAt(index, object) {
		const objectInfluences = object.morphTargetInfluences;
		const len = objectInfluences.length + 1;
		if (this.morphTexture === null) this.morphTexture = new DataTexture(new Float32Array(len * this.count), len, this.count, RedFormat, FloatType);
		const array = this.morphTexture.source.data.data;
		let morphInfluencesSum = 0;
		for (let i = 0; i < objectInfluences.length; i++) morphInfluencesSum += objectInfluences[i];
		const morphBaseInfluence = this.geometry.morphTargetsRelative ? 1 : 1 - morphInfluencesSum;
		const dataIndex = len * index;
		array[dataIndex] = morphBaseInfluence;
		array.set(objectInfluences, dataIndex + 1);
		return this;
	}
	updateMorphTargets() {}
	/**
	* Frees the GPU-related resources allocated by this instance. Call this
	* method whenever this instance is no longer used in your app.
	*/
	dispose() {
		super.dispose();
		this.instanceMatrix.dispose();
		if (this.instanceColor !== null) this.instanceColor.dispose();
		if (this.morphTexture !== null) {
			this.morphTexture.dispose();
			this.morphTexture = null;
		}
		if (this.previousMorphTexture !== null) {
			this.previousMorphTexture.dispose();
			this.previousMorphTexture = null;
		}
	}
};
/**
* A geometry class for a rectangular cuboid with a given width, height, and depth.
* On creation, the cuboid is centred on the origin, with each edge parallel to one
* of the axes.
*
* ```js
* const geometry = new THREE.BoxGeometry( 1, 1, 1 );
* const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
* const cube = new THREE.Mesh( geometry, material );
* scene.add( cube );
* ```
*
* @augments BufferGeometry
* @demo scenes/geometry-browser.html#BoxGeometry
*/
var BoxGeometry = class BoxGeometry extends BufferGeometry {
	/**
	* Constructs a new box geometry.
	*
	* @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
	* @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
	* @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
	* @param {number} [widthSegments=1] - Number of segmented rectangular faces along the width of the sides.
	* @param {number} [heightSegments=1] - Number of segmented rectangular faces along the height of the sides.
	* @param {number} [depthSegments=1] - Number of segmented rectangular faces along the depth of the sides.
	*/
	constructor(width = 1, height = 1, depth = 1, widthSegments = 1, heightSegments = 1, depthSegments = 1) {
		super();
		this.type = "BoxGeometry";
		/**
		* Holds the constructor parameters that have been
		* used to generate the geometry. Any modification
		* after instantiation does not change the geometry.
		*
		* @type {Object}
		*/
		this.parameters = {
			width,
			height,
			depth,
			widthSegments,
			heightSegments,
			depthSegments
		};
		const scope = this;
		widthSegments = Math.floor(widthSegments);
		heightSegments = Math.floor(heightSegments);
		depthSegments = Math.floor(depthSegments);
		const indices = [];
		const vertices = [];
		const normals = [];
		const uvs = [];
		let numberOfVertices = 0;
		let groupStart = 0;
		buildPlane("z", "y", "x", -1, -1, depth, height, width, depthSegments, heightSegments, 0);
		buildPlane("z", "y", "x", 1, -1, depth, height, -width, depthSegments, heightSegments, 1);
		buildPlane("x", "z", "y", 1, 1, width, depth, height, widthSegments, depthSegments, 2);
		buildPlane("x", "z", "y", 1, -1, width, depth, -height, widthSegments, depthSegments, 3);
		buildPlane("x", "y", "z", 1, -1, width, height, depth, widthSegments, heightSegments, 4);
		buildPlane("x", "y", "z", -1, -1, width, height, -depth, widthSegments, heightSegments, 5);
		this.setIndex(indices);
		this.setAttribute("position", new Float32BufferAttribute(vertices, 3));
		this.setAttribute("normal", new Float32BufferAttribute(normals, 3));
		this.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
		function buildPlane(u, v, w, udir, vdir, width, height, depth, gridX, gridY, materialIndex) {
			const segmentWidth = width / gridX;
			const segmentHeight = height / gridY;
			const widthHalf = width / 2;
			const heightHalf = height / 2;
			const depthHalf = depth / 2;
			const gridX1 = gridX + 1;
			const gridY1 = gridY + 1;
			let vertexCounter = 0;
			let groupCount = 0;
			const vector = new Vector3();
			for (let iy = 0; iy < gridY1; iy++) {
				const y = iy * segmentHeight - heightHalf;
				for (let ix = 0; ix < gridX1; ix++) {
					vector[u] = (ix * segmentWidth - widthHalf) * udir;
					vector[v] = y * vdir;
					vector[w] = depthHalf;
					vertices.push(vector.x, vector.y, vector.z);
					vector[u] = 0;
					vector[v] = 0;
					vector[w] = depth > 0 ? 1 : -1;
					normals.push(vector.x, vector.y, vector.z);
					uvs.push(ix / gridX);
					uvs.push(1 - iy / gridY);
					vertexCounter += 1;
				}
			}
			for (let iy = 0; iy < gridY; iy++) for (let ix = 0; ix < gridX; ix++) {
				const a = numberOfVertices + ix + gridX1 * iy;
				const b = numberOfVertices + ix + gridX1 * (iy + 1);
				const c = numberOfVertices + (ix + 1) + gridX1 * (iy + 1);
				const d = numberOfVertices + (ix + 1) + gridX1 * iy;
				indices.push(a, b, d);
				indices.push(b, c, d);
				groupCount += 6;
			}
			scope.addGroup(groupStart, groupCount, materialIndex);
			groupStart += groupCount;
			numberOfVertices += vertexCounter;
		}
	}
	copy(source) {
		super.copy(source);
		this.parameters = Object.assign({}, source.parameters);
		return this;
	}
	/**
	* Factory method for creating an instance of this class from the given
	* JSON object.
	*
	* @param {Object} data - A JSON object representing the serialized geometry.
	* @return {BoxGeometry} A new instance.
	*/
	static fromJSON(data) {
		return new BoxGeometry(data.width, data.height, data.depth, data.widthSegments, data.heightSegments, data.depthSegments);
	}
};
/**
* Converts an array to a specific type.
*
* @param {TypedArray|Array} array - The array to convert.
* @param {TypedArray.constructor} type - The constructor of a typed array that defines the new type.
* @return {TypedArray} The converted array.
*/
function convertArray(array, type) {
	if (!array || array.constructor === type) return array;
	if (typeof type.BYTES_PER_ELEMENT === "number") return new type(array);
	return Array.prototype.slice.call(array);
}
/**
* Returns `true` if the given keyframe track settings hold Bezier tangent data.
*
* @param {?Object} settings - The settings of a keyframe track.
* @return {boolean} Whether both tangent arrays are defined or not.
*/
function hasTangents(settings) {
	return settings !== void 0 && settings.inTangents !== void 0 && settings.outTangents !== void 0;
}
/**
* Abstract base class of interpolants over parametric samples.
*
* The parameter domain is one dimensional, typically the time or a path
* along a curve defined by the data.
*
* The sample values can have any dimensionality and derived classes may
* apply special interpretations to the data.
*
* This class provides the interval seek in a Template Method, deferring
* the actual interpolation to derived classes.
*
* Time complexity is O(1) for linear access crossing at most two points
* and O(log N) for random access, where N is the number of positions.
*
* References: {@link http://www.oodesign.com/template-method-pattern.html}
*
* @abstract
*/
var Interpolant = class {
	/**
	* Constructs a new interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		/**
		* The parameter positions.
		*
		* @type {TypedArray}
		*/
		this.parameterPositions = parameterPositions;
		/**
		* A cache index.
		*
		* @private
		* @type {number}
		* @default 0
		*/
		this._cachedIndex = 0;
		/**
		* The result buffer.
		*
		* @type {TypedArray}
		*/
		this.resultBuffer = resultBuffer !== void 0 ? resultBuffer : new sampleValues.constructor(sampleSize);
		/**
		* The sample values.
		*
		* @type {TypedArray}
		*/
		this.sampleValues = sampleValues;
		/**
		* The value size.
		*
		* @type {number}
		*/
		this.valueSize = sampleSize;
		/**
		* The interpolation settings.
		*
		* @type {?Object}
		* @default null
		*/
		this.settings = null;
		/**
		* The default settings object.
		*
		* @type {Object}
		*/
		this.DefaultSettings_ = {};
	}
	/**
	* Evaluate the interpolant at position `t`.
	*
	* @param {number} t - The parameter position (e.g. time) at which to evaluate.
	* @return {TypedArray} The result buffer.
	*/
	evaluate(t) {
		const pp = this.parameterPositions;
		let i1 = this._cachedIndex, t1 = pp[i1], t0 = pp[i1 - 1];
		validate_interval: {
			seek: {
				let right;
				linear_scan: {
					forward_scan: if (!(t < t1)) {
						for (let giveUpAt = i1 + 2;;) {
							if (t1 === void 0) {
								if (t < t0) break forward_scan;
								i1 = pp.length;
								this._cachedIndex = i1;
								return this.copySampleValue_(i1 - 1);
							}
							if (i1 === giveUpAt) break;
							t0 = t1;
							t1 = pp[++i1];
							if (t < t1) break seek;
						}
						right = pp.length;
						break linear_scan;
					}
					if (!(t >= t0)) {
						const t1global = pp[1];
						if (t < t1global) {
							i1 = 2;
							t0 = t1global;
						}
						for (let giveUpAt = i1 - 2;;) {
							if (t0 === void 0) {
								this._cachedIndex = 0;
								return this.copySampleValue_(0);
							}
							if (i1 === giveUpAt) break;
							t1 = t0;
							t0 = pp[--i1 - 1];
							if (t >= t0) break seek;
						}
						right = i1;
						i1 = 0;
						break linear_scan;
					}
					break validate_interval;
				}
				while (i1 < right) {
					const mid = i1 + right >>> 1;
					if (t < pp[mid]) right = mid;
					else i1 = mid + 1;
				}
				t1 = pp[i1];
				t0 = pp[i1 - 1];
				if (t0 === void 0) {
					this._cachedIndex = 0;
					return this.copySampleValue_(0);
				}
				if (t1 === void 0) {
					i1 = pp.length;
					this._cachedIndex = i1;
					return this.copySampleValue_(i1 - 1);
				}
			}
			this._cachedIndex = i1;
			this.intervalChanged_(i1, t0, t1);
		}
		return this.interpolate_(i1, t0, t, t1);
	}
	/**
	* Returns the interpolation settings.
	*
	* @return {Object} The interpolation settings.
	*/
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	/**
	* Copies a sample value to the result buffer.
	*
	* @param {number} index - An index into the sample value buffer.
	* @return {TypedArray} The result buffer.
	*/
	copySampleValue_(index) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset = index * stride;
		for (let i = 0; i !== stride; ++i) result[i] = values[offset + i];
		return result;
	}
	/**
	* Interpolates between the samples at `i1 - 1` and `i1` and writes the result
	* to the result buffer.
	*
	* @abstract
	* @param {number} i1 - An index into the sample value buffer.
	* @param {number} t0 - The previous parameter position.
	* @param {number} t - The current parameter position.
	* @param {number} t1 - The next parameter position.
	* @return {TypedArray} The result buffer.
	*/
	interpolate_() {
		throw new Error("THREE.Interpolant: Call to abstract method.");
	}
	/**
	* Optional method that is executed when the interval has changed.
	*
	* @param {number} i1 - An index into the sample value buffer.
	* @param {number} t0 - The previous parameter position.
	* @param {number} t1 - The next parameter position.
	*/
	intervalChanged_() {}
};
/**
* Fast and simple cubic spline interpolant.
*
* It was derived from a Hermitian construction setting the first derivative
* at each sample position to the linear slope between neighboring positions
* over their parameter interval.
*
* @augments Interpolant
*/
var CubicInterpolant = class extends Interpolant {
	/**
	* Constructs a new cubic interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
		this._weightPrev = -0;
		this._offsetPrev = -0;
		this._weightNext = -0;
		this._offsetNext = -0;
		this.DefaultSettings_ = {
			endingStart: ZeroCurvatureEnding,
			endingEnd: ZeroCurvatureEnding
		};
	}
	intervalChanged_(i1, t0, t1) {
		const pp = this.parameterPositions;
		let iPrev = i1 - 2, iNext = i1 + 1, tPrev = pp[iPrev], tNext = pp[iNext];
		if (tPrev === void 0) switch (this.getSettings_().endingStart) {
			case ZeroSlopeEnding:
				iPrev = i1;
				tPrev = 2 * t0 - t1;
				break;
			case WrapAroundEnding:
				iPrev = pp.length - 2;
				tPrev = t0 + pp[iPrev] - pp[iPrev + 1];
				break;
			default:
				iPrev = i1;
				tPrev = t1;
		}
		if (tNext === void 0) switch (this.getSettings_().endingEnd) {
			case ZeroSlopeEnding:
				iNext = i1;
				tNext = 2 * t1 - t0;
				break;
			case WrapAroundEnding:
				iNext = 1;
				tNext = t1 + pp[1] - pp[0];
				break;
			default:
				iNext = i1 - 1;
				tNext = t0;
		}
		const halfDt = (t1 - t0) * .5, stride = this.valueSize;
		this._weightPrev = halfDt / (t0 - tPrev);
		this._weightNext = halfDt / (tNext - t1);
		this._offsetPrev = iPrev * stride;
		this._offsetNext = iNext * stride;
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, o1 = i1 * stride, o0 = o1 - stride, oP = this._offsetPrev, oN = this._offsetNext, wP = this._weightPrev, wN = this._weightNext, p = (t - t0) / (t1 - t0), pp = p * p, ppp = pp * p;
		const sP = -wP * ppp + 2 * wP * pp - wP * p;
		const s0 = (1 + wP) * ppp + (-1.5 - 2 * wP) * pp + (-.5 + wP) * p + 1;
		const s1 = (-1 - wN) * ppp + (1.5 + wN) * pp + .5 * p;
		const sN = wN * ppp - wN * pp;
		for (let i = 0; i !== stride; ++i) result[i] = sP * values[oP + i] + s0 * values[o0 + i] + s1 * values[o1 + i] + sN * values[oN + i];
		return result;
	}
};
/**
* A basic linear interpolant.
*
* @augments Interpolant
*/
var LinearInterpolant = class extends Interpolant {
	/**
	* Constructs a new linear interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset1 = i1 * stride, offset0 = offset1 - stride, weight1 = (t - t0) / (t1 - t0), weight0 = 1 - weight1;
		for (let i = 0; i !== stride; ++i) result[i] = values[offset0 + i] * weight0 + values[offset1 + i] * weight1;
		return result;
	}
};
/**
* Interpolant that evaluates to the sample value at the position preceding
* the parameter.
*
* @augments Interpolant
*/
var DiscreteInterpolant = class extends Interpolant {
	/**
	* Constructs a new discrete interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1) {
		return this.copySampleValue_(i1 - 1);
	}
};
/**
* A Bezier interpolant using cubic Bezier curves with 2D control points.
*
* This interpolant supports the COLLADA/Maya style of Bezier animation where
* each keyframe has explicit in/out tangent control points specified as
* 2D coordinates (time, value).
*
* Tangent data is read from `inTangents` and `outTangents` on the interpolant
* (populated by `KeyframeTrack.InterpolantFactoryMethodBezier`).
*
* For a track with N keyframes and stride S:
* - Each tangent array has N * S * 2 values
* - Layout: [k0_c0_time, k0_c0_value, k0_c1_time, k0_c1_value, ..., k0_cS_time, k0_cS_value,
*            k1_c0_time, k1_c0_value, ...]
*
* @augments Interpolant
*/
var BezierInterpolant = class extends Interpolant {
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer;
		const values = this.sampleValues;
		const stride = this.valueSize;
		const offset1 = i1 * stride;
		const offset0 = offset1 - stride;
		const inTangents = this.inTangents;
		const outTangents = this.outTangents;
		if (!inTangents || !outTangents) {
			const weight1 = (t - t0) / (t1 - t0);
			const weight0 = 1 - weight1;
			for (let i = 0; i !== stride; ++i) result[i] = values[offset0 + i] * weight0 + values[offset1 + i] * weight1;
			return result;
		}
		const tangentStride = stride * 2;
		const i0 = i1 - 1;
		for (let i = 0; i !== stride; ++i) {
			const v0 = values[offset0 + i];
			const v1 = values[offset1 + i];
			const outTangentOffset = i0 * tangentStride + i * 2;
			const c0x = outTangents[outTangentOffset];
			const c0y = outTangents[outTangentOffset + 1];
			const inTangentOffset = i1 * tangentStride + i * 2;
			const c1x = inTangents[inTangentOffset];
			const c1y = inTangents[inTangentOffset + 1];
			const s = solveBezierParameter(t, t0, c0x, c1x, t1);
			result[i] = cubicBezier(s, v0, c0y, c1y, v1);
		}
		return result;
	}
};
function cubicBezier(s, p0, p1, p2, p3) {
	const k = 1 - s;
	return k * k * k * p0 + 3 * k * k * s * p1 + 3 * k * s * s * p2 + s * s * s * p3;
}
function cubicBezierSlope(s, p0, p1, p2, p3) {
	const k = 1 - s;
	return 3 * k * k * (p1 - p0) + 6 * k * s * (p2 - p1) + 3 * s * s * (p3 - p2);
}
function solveBezierParameter(x, x0, x1, x2, x3) {
	let s = (x - x0) / (x3 - x0);
	for (let i = 0; i < 8; i++) {
		const error = cubicBezier(s, x0, x1, x2, x3) - x;
		if (Math.abs(error) < 1e-10) break;
		const slope = cubicBezierSlope(s, x0, x1, x2, x3);
		if (Math.abs(slope) < 1e-10) break;
		s = Math.max(0, Math.min(1, s - error / slope));
	}
	return s;
}
/**
* Represents a timed sequence of keyframes, which are composed of lists of
* times and related values, and which are used to animate a specific property
* of an object.
*/
var KeyframeTrack = class {
	/**
	* Constructs a new keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number|string|boolean>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		if (name === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
		if (times === void 0 || times.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + name);
		/**
		* The track's name can refer to morph targets or bones or
		* possibly other values within an animated object. See {@link PropertyBinding#parseTrackName}
		* for the forms of strings that can be parsed for property binding.
		*
		* @type {string}
		*/
		this.name = name;
		/**
		* The keyframe times.
		*
		* @type {Float32Array}
		*/
		this.times = convertArray(times, this.TimeBufferType);
		/**
		* The keyframe values.
		*
		* @type {Float32Array}
		*/
		this.values = convertArray(values, this.ValueBufferType);
		this.setInterpolation(interpolation || this.DefaultInterpolation);
	}
	/**
	* Converts the keyframe track to JSON.
	*
	* @static
	* @param {KeyframeTrack} track - The keyframe track to serialize.
	* @return {Object} The serialized keyframe track as JSON.
	*/
	static toJSON(track) {
		const trackType = track.constructor;
		let json;
		if (trackType.toJSON !== this.toJSON) json = trackType.toJSON(track);
		else {
			json = {
				"name": track.name,
				"times": convertArray(track.times, Array),
				"values": convertArray(track.values, Array)
			};
			const interpolation = track.getInterpolation();
			if (interpolation !== track.DefaultInterpolation) json.interpolation = interpolation;
			if (hasTangents(track.settings)) json.settings = {
				inTangents: convertArray(track.settings.inTangents, Array),
				outTangents: convertArray(track.settings.outTangents, Array)
			};
		}
		json.type = track.ValueTypeName;
		return json;
	}
	/**
	* Factory method for creating a new discrete interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {DiscreteInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodDiscrete(result) {
		return new DiscreteInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new linear interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {LinearInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodLinear(result) {
		return new LinearInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new smooth interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {CubicInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodSmooth(result) {
		return new CubicInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new Bezier interpolant.
	*
	* The Bezier interpolant requires tangent data to be set via the `settings` property
	* on the track before creating the interpolant. The settings should contain:
	* - `inTangents`: Float32Array with [time, value] pairs per keyframe per component
	* - `outTangents`: Float32Array with [time, value] pairs per keyframe per component
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {BezierInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodBezier(result) {
		const interpolant = new BezierInterpolant(this.times, this.values, this.getValueSize(), result);
		if (this.settings) {
			interpolant.inTangents = this.settings.inTangents;
			interpolant.outTangents = this.settings.outTangents;
		}
		return interpolant;
	}
	/**
	* Defines the interpolation factor method for this keyframe track.
	*
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} interpolation - The interpolation type.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	setInterpolation(interpolation) {
		let factoryMethod;
		switch (interpolation) {
			case InterpolateDiscrete:
				factoryMethod = this.InterpolantFactoryMethodDiscrete;
				break;
			case InterpolateLinear:
				factoryMethod = this.InterpolantFactoryMethodLinear;
				break;
			case InterpolateSmooth:
				factoryMethod = this.InterpolantFactoryMethodSmooth;
				break;
			case InterpolateBezier: factoryMethod = this.InterpolantFactoryMethodBezier;
		}
		if (factoryMethod === void 0) {
			const message = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) {
				if (interpolation !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
				else throw new Error(message);
			}
			warn("KeyframeTrack:", message);
			return this;
		}
		this.createInterpolant = factoryMethod;
		return this;
	}
	/**
	* Returns the current interpolation type.
	*
	* @return {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} The interpolation type.
	*/
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return InterpolateDiscrete;
			case this.InterpolantFactoryMethodLinear: return InterpolateLinear;
			case this.InterpolantFactoryMethodSmooth: return InterpolateSmooth;
			case this.InterpolantFactoryMethodBezier: return InterpolateBezier;
		}
	}
	/**
	* Returns the value size.
	*
	* @return {number} The value size.
	*/
	getValueSize() {
		return this.values.length / this.times.length;
	}
	/**
	* Moves all keyframes either forward or backward in time.
	*
	* @param {number} timeOffset - The offset to move the time values.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	shift(timeOffset) {
		if (timeOffset !== 0) {
			const times = this.times;
			for (let i = 0, n = times.length; i !== n; ++i) times[i] += timeOffset;
			if (hasTangents(this.settings)) {
				shiftTangentTimes(this.settings.inTangents, timeOffset);
				shiftTangentTimes(this.settings.outTangents, timeOffset);
			}
		}
		return this;
	}
	/**
	* Scale all keyframe times by a factor (useful for frame - seconds conversions).
	*
	* @param {number} timeScale - The time scale.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	scale(timeScale) {
		if (timeScale !== 1) {
			const times = this.times;
			for (let i = 0, n = times.length; i !== n; ++i) times[i] *= timeScale;
			if (hasTangents(this.settings)) {
				scaleTangentTimes(this.settings.inTangents, timeScale);
				scaleTangentTimes(this.settings.outTangents, timeScale);
			}
		}
		return this;
	}
	/**
	* Removes keyframes before and after animation without changing any values within the defined time range.
	*
	* Note: The method does not shift around keys to the start of the track time, because for interpolated
	* keys this will change their values
	*
	* @param {number} startTime - The start time.
	* @param {number} endTime - The end time.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	trim(startTime, endTime) {
		const times = this.times, nKeys = times.length;
		let from = 0, to = nKeys - 1;
		while (from !== nKeys && times[from] < startTime) ++from;
		while (to !== -1 && times[to] > endTime) --to;
		++to;
		if (from !== 0 || to !== nKeys) {
			if (from >= to) {
				to = Math.max(to, 1);
				from = to - 1;
			}
			const stride = this.getValueSize();
			this.times = times.slice(from, to);
			this.values = this.values.slice(from * stride, to * stride);
		}
		return this;
	}
	/**
	* Performs minimal validation on the keyframe track. Returns `true` if the values
	* are valid.
	*
	* @return {boolean} Whether the keyframes are valid or not.
	*/
	validate() {
		let valid = true;
		const valueSize = this.getValueSize();
		if (valueSize - Math.floor(valueSize) !== 0) {
			error("KeyframeTrack: Invalid value size in track.", this);
			valid = false;
		}
		const times = this.times, values = this.values, nKeys = times.length;
		if (nKeys === 0) {
			error("KeyframeTrack: Track is empty.", this);
			valid = false;
		}
		let prevTime = null;
		for (let i = 0; i !== nKeys; i++) {
			const currTime = times[i];
			if (typeof currTime === "number" && isNaN(currTime)) {
				error("KeyframeTrack: Time is not a valid number.", this, i, currTime);
				valid = false;
				break;
			}
			if (prevTime !== null && prevTime > currTime) {
				error("KeyframeTrack: Out of order keys.", this, i, currTime, prevTime);
				valid = false;
				break;
			}
			prevTime = currTime;
		}
		if (values !== void 0) {
			if (isTypedArray(values)) for (let i = 0, n = values.length; i !== n; ++i) {
				const value = values[i];
				if (isNaN(value)) {
					error("KeyframeTrack: Value is not a valid number.", this, i, value);
					valid = false;
					break;
				}
			}
		}
		return valid;
	}
	/**
	* Optimizes this keyframe track by removing equivalent sequential keys (which are
	* common in morph target sequences).
	*
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	optimize() {
		const times = this.times.slice(), values = this.values.slice(), stride = this.getValueSize(), smoothInterpolation = this.getInterpolation() === InterpolateSmooth, lastIndex = times.length - 1;
		let writeIndex = 1;
		for (let i = 1; i < lastIndex; ++i) {
			let keep = false;
			const time = times[i];
			if (time !== times[i + 1] && (i !== 1 || time !== times[0])) {
				if (!smoothInterpolation) {
					const offset = i * stride, offsetP = offset - stride, offsetN = offset + stride;
					for (let j = 0; j !== stride; ++j) {
						const value = values[offset + j];
						if (value !== values[offsetP + j] || value !== values[offsetN + j]) {
							keep = true;
							break;
						}
					}
				} else keep = true;
			}
			if (keep) {
				if (i !== writeIndex) {
					times[writeIndex] = times[i];
					const readOffset = i * stride, writeOffset = writeIndex * stride;
					for (let j = 0; j !== stride; ++j) values[writeOffset + j] = values[readOffset + j];
				}
				++writeIndex;
			}
		}
		if (lastIndex > 0) {
			times[writeIndex] = times[lastIndex];
			for (let readOffset = lastIndex * stride, writeOffset = writeIndex * stride, j = 0; j !== stride; ++j) values[writeOffset + j] = values[readOffset + j];
			++writeIndex;
		}
		if (writeIndex !== times.length) {
			this.times = times.slice(0, writeIndex);
			this.values = values.slice(0, writeIndex * stride);
		} else {
			this.times = times;
			this.values = values;
		}
		return this;
	}
	/**
	* Returns a new keyframe track with copied values from this instance.
	*
	* @return {KeyframeTrack} A clone of this instance.
	*/
	clone() {
		const times = this.times.slice();
		const values = this.values.slice();
		const track = new this.constructor(this.name, times, values);
		track.createInterpolant = this.createInterpolant;
		if (hasTangents(this.settings)) track.settings = {
			inTangents: this.settings.inTangents.slice(),
			outTangents: this.settings.outTangents.slice()
		};
		return track;
	}
};
function shiftTangentTimes(tangents, timeOffset) {
	for (let i = 0, n = tangents.length; i !== n; i += 2) tangents[i] += timeOffset;
}
function scaleTangentTimes(tangents, timeScale) {
	for (let i = 0, n = tangents.length; i !== n; i += 2) tangents[i] *= timeScale;
}
/**
* The value type name.
*
* @type {string}
* @default ''
*/
KeyframeTrack.prototype.ValueTypeName = "";
/**
* The time buffer type of this keyframe track.
*
* @type {(TypedArray.constructor|Array.constructor)}
* @default Float32Array
*/
KeyframeTrack.prototype.TimeBufferType = Float32Array;
/**
* The value buffer type of this keyframe track.
*
* @type {(TypedArray.constructor|Array.constructor)}
* @default Float32Array
*/
KeyframeTrack.prototype.ValueBufferType = Float32Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)}
* @default InterpolateLinear
*/
KeyframeTrack.prototype.DefaultInterpolation = InterpolateLinear;
/**
* A track for boolean keyframe values.
*
* @augments KeyframeTrack
*/
var BooleanKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new boolean keyframe track.
	*
	* This keyframe track type has no `interpolation` parameter because the
	* interpolation is always discrete.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<boolean>} values - A list of keyframe values.
	*/
	constructor(name, times, values) {
		super(name, times, values);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'bool'
*/
BooleanKeyframeTrack.prototype.ValueTypeName = "bool";
/**
* The value buffer type of this keyframe track.
*
* @type {(TypedArray.constructor|Array.constructor)}
* @default Array
*/
BooleanKeyframeTrack.prototype.ValueBufferType = Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)}
* @default InterpolateDiscrete
*/
BooleanKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for color keyframe values.
*
* @augments KeyframeTrack
*/
var ColorKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new color keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'color'
*/
ColorKeyframeTrack.prototype.ValueTypeName = "color";
/**
* A track for numeric keyframe values.
*
* @augments KeyframeTrack
*/
var NumberKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new number keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'number'
*/
NumberKeyframeTrack.prototype.ValueTypeName = "number";
/**
* Spherical linear unit quaternion interpolant.
*
* @augments Interpolant
*/
var QuaternionLinearInterpolant = class extends Interpolant {
	/**
	* Constructs a new SLERP interpolant.
	*
	* @param {TypedArray} parameterPositions - The ascending parameter positions of the samples, e.g. keyframe times.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, alpha = (t - t0) / (t1 - t0);
		let offset = i1 * stride;
		for (let end = offset + stride; offset !== end; offset += 4) Quaternion.slerpFlat(result, 0, values, offset - stride, values, offset, alpha);
		return result;
	}
};
/**
* A track for Quaternion keyframe values.
*
* @augments KeyframeTrack
*/
var QuaternionKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new Quaternion keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete)} [interpolation] - The interpolation type. `InterpolateSmooth` is not supported for quaternions.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
	/**
	* Overwritten so the method returns Quaternion based interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {QuaternionLinearInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodLinear(result) {
		return new QuaternionLinearInterpolant(this.times, this.values, this.getValueSize(), result);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'quaternion'
*/
QuaternionKeyframeTrack.prototype.ValueTypeName = "quaternion";
QuaternionKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for string keyframe values.
*
* @augments KeyframeTrack
*/
var StringKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new string keyframe track.
	*
	* This keyframe track type has no `interpolation` parameter because the
	* interpolation is always discrete.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<string>} values - A list of keyframe values.
	*/
	constructor(name, times, values) {
		super(name, times, values);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'string'
*/
StringKeyframeTrack.prototype.ValueTypeName = "string";
/**
* The value buffer type of this keyframe track.
*
* @type {(TypedArray.constructor|Array.constructor)}
* @default Array
*/
StringKeyframeTrack.prototype.ValueBufferType = Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)}
* @default InterpolateDiscrete
*/
StringKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
StringKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
StringKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for vector keyframe values.
*
* @augments KeyframeTrack
*/
var VectorKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new vector keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'vector'
*/
VectorKeyframeTrack.prototype.ValueTypeName = "vector";
/**
* Handles and keeps track of loaded and pending data. A default global
* instance of this class is created and used by loaders if not supplied
* manually.
*
* In general that should be sufficient, however there are times when it can
* be useful to have separate loaders - for example if you want to show
* separate loading bars for objects and textures.
*
* ```js
* const manager = new THREE.LoadingManager();
* manager.onLoad = () => console.log( 'Loading complete!' );
*
* const loader1 = new OBJLoader( manager );
* const loader2 = new ColladaLoader( manager );
* ```
*/
var LoadingManager = class {
	/**
	* Constructs a new loading manager.
	*
	* @param {Function} [onLoad] - Executes when all items have been loaded.
	* @param {Function} [onProgress] - Executes when single items have been loaded. Receives `( url, itemsLoaded, itemsTotal )`.
	* @param {Function} [onError] - Executes when an error occurs. Receives the `url` of the item that failed.
	*/
	constructor(onLoad, onProgress, onError) {
		const scope = this;
		let isLoading = false;
		let itemsLoaded = 0;
		let itemsTotal = 0;
		let urlModifier = void 0;
		const handlers = [];
		/**
		* Executes when the first item of a new loading batch starts loading.
		* Receives `( url, itemsLoaded, itemsTotal )`.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onStart = void 0;
		/**
		* Executes when all items have been loaded.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onLoad = onLoad;
		/**
		* Executes when single items have been loaded.
		* Receives `( url, itemsLoaded, itemsTotal )`.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onProgress = onProgress;
		/**
		* Executes when an error occurs. Receives the `url` of the item that failed.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onError = onError;
		/**
		* Used for aborting ongoing requests in loaders using this manager.
		*
		* @private
		* @type {AbortController | null}
		*/
		this._abortController = null;
		/**
		* This should be called by any loader using the manager when the loader
		* starts loading an item.
		*
		* @param {string} url - The URL to load.
		*/
		this.itemStart = function(url) {
			itemsTotal++;
			if (isLoading === false) {
				if (scope.onStart !== void 0) scope.onStart(url, itemsLoaded, itemsTotal);
			}
			isLoading = true;
		};
		/**
		* This should be called by any loader using the manager when the loader
		* ended loading an item.
		*
		* @param {string} url - The URL of the loaded item.
		*/
		this.itemEnd = function(url) {
			itemsLoaded++;
			if (scope.onProgress !== void 0) scope.onProgress(url, itemsLoaded, itemsTotal);
			if (itemsLoaded === itemsTotal) {
				isLoading = false;
				if (scope.onLoad !== void 0) scope.onLoad();
			}
		};
		/**
		* This should be called by any loader using the manager when the loader
		* encounters an error when loading an item.
		*
		* @param {string} url - The URL of the item that produces an error.
		*/
		this.itemError = function(url) {
			if (scope.onError !== void 0) scope.onError(url);
		};
		/**
		* Given a URL, uses the URL modifier callback (if any) and returns a
		* resolved URL. If no URL modifier is set, returns the original URL.
		*
		* @param {string} url - The URL to load.
		* @return {string} The resolved URL.
		*/
		this.resolveURL = function(url) {
			url = url.normalize("NFC");
			if (urlModifier) return urlModifier(url);
			return url;
		};
		/**
		* If provided, the callback will be passed each resource URL before a
		* request is sent. The callback may return the original URL, or a new URL to
		* override loading behavior. This behavior can be used to load assets from
		* .ZIP files, drag-and-drop APIs, and Data URIs.
		*
		* ```js
		* const blobs = {'fish.gltf': blob1, 'diffuse.png': blob2, 'normal.png': blob3};
		*
		* const manager = new THREE.LoadingManager();
		*
		* // Initialize loading manager with URL callback.
		* const objectURLs = [];
		* manager.setURLModifier( ( url ) => {
		*
		* 	// resources of the glTF asset are requested relative to it, e.g. './diffuse.png'
		* 	const blob = blobs[ url.replace( /^\.\//, '' ) ];
		* 	if ( blob === undefined ) return url;
		*
		* 	url = URL.createObjectURL( blob );
		* 	objectURLs.push( url );
		* 	return url;
		*
		* } );
		*
		* // Load as usual, then revoke the blob URLs.
		* const loader = new GLTFLoader( manager );
		* loader.load( 'fish.gltf', (gltf) => {
		*
		* 	scene.add( gltf.scene );
		* 	objectURLs.forEach( ( url ) => URL.revokeObjectURL( url ) );
		*
		* } );
		* ```
		*
		* @param {function(string):string} transform - URL modifier callback. Called with an URL and must return a resolved URL.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.setURLModifier = function(transform) {
			urlModifier = transform;
			return this;
		};
		/**
		* Registers a loader with the given regular expression. Can be used to
		* define what loader should be used in order to load specific files. A
		* typical use case is to overwrite the default loader for textures.
		*
		* ```js
		* // add handler for TGA textures
		* manager.addHandler( /\.tga$/i, new TGALoader() );
		* ```
		*
		* @param {RegExp} regex - A regular expression.
		* @param {Loader} loader - A loader that should handle matched cases.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.addHandler = function(regex, loader) {
			handlers.push(regex, loader);
			return this;
		};
		/**
		* Removes the loader for the given regular expression.
		*
		* @param {RegExp} regex - The same regular expression instance that was passed to {@link LoadingManager#addHandler}.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.removeHandler = function(regex) {
			const index = handlers.indexOf(regex);
			if (index !== -1) handlers.splice(index, 2);
			return this;
		};
		/**
		* Can be used to retrieve the registered loader for the given file path.
		*
		* @param {string} file - The file path.
		* @return {?Loader} The registered loader. Returns `null` if no loader was found.
		*/
		this.getHandler = function(file) {
			for (let i = 0, l = handlers.length; i < l; i += 2) {
				const regex = handlers[i];
				const loader = handlers[i + 1];
				if (regex.global) regex.lastIndex = 0;
				if (regex.test(file)) return loader;
			}
			return null;
		};
		/**
		* Can be used to abort ongoing loading requests in loaders using this manager.
		* The abort only works for loaders that observe {@link LoadingManager#abortController}
		* (e.g. {@link FileLoader} and {@link ImageBitmapLoader}) and if `AbortSignal.any()`
		* is supported in the browser.
		*
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.abort = function() {
			this.abortController.abort();
			this._abortController = null;
			return this;
		};
	}
	/**
	* Used for aborting ongoing requests in loaders using this manager.
	*
	* @type {AbortController}
	*/
	get abortController() {
		if (!this._abortController) this._abortController = new AbortController();
		return this._abortController;
	}
};
/**
* The global default loading manager.
*
* @constant
* @type {LoadingManager}
*/
const DefaultLoadingManager = /*@__PURE__*/ new LoadingManager();
/**
* Abstract base class for loaders.
*
* @abstract
*/
var Loader = class {
	/**
	* Constructs a new loader.
	*
	* @param {LoadingManager} [manager] - The loading manager.
	*/
	constructor(manager) {
		/**
		* The loading manager.
		*
		* @type {LoadingManager}
		* @default DefaultLoadingManager
		*/
		this.manager = manager !== void 0 ? manager : DefaultLoadingManager;
		/**
		* The crossOrigin string to implement CORS for loading the url from a
		* different domain that allows CORS.
		*
		* @type {string}
		* @default 'anonymous'
		*/
		this.crossOrigin = "anonymous";
		/**
		* Whether cross-origin `fetch()` requests include credentials.
		*
		* @type {boolean}
		* @default false
		*/
		this.withCredentials = false;
		/**
		* The base path from which the asset will be loaded.
		*
		* @type {string}
		*/
		this.path = "";
		/**
		* The base path from which additional resources like textures will be loaded.
		*
		* @type {string}
		*/
		this.resourcePath = "";
		/**
		* The [request header](https://developer.mozilla.org/en-US/docs/Glossary/Request_header)
		* used in HTTP request.
		*
		* @type {Object<string, any>}
		*/
		this.requestHeader = {};
		/**
		* The request priority hint. Image loaders use `HTMLImageElement.fetchPriority`.
		*
		* @type {('high'|'low'|'auto')}
		* @default 'auto'
		*/
		this.priority = "auto";
		/**
		* The HTTP cache mode passed to `fetch()`. This does not affect {@link Cache}
		* or loaders using `HTMLImageElement`.
		*
		* @type {('default'|'no-store'|'reload'|'no-cache'|'force-cache')}
		* @default 'default'
		*/
		this.cache = "default";
		if (typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	/**
	* This method needs to be implemented by all concrete loaders. It holds the
	* logic for loading assets from the backend.
	*
	* @abstract
	* @param {string} url - The path/URL of the file to be loaded.
	* @param {Function} onLoad - Executed when the loading process has been finished.
	* @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
	* @param {onErrorCallback} [onError] - Executed when errors occur.
	*/
	load() {}
	/**
	* A async version of {@link Loader#load}.
	*
	* @param {string} url - The path/URL of the file to be loaded.
	* @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
	* @return {Promise} A Promise that resolves when the asset has been loaded.
	*/
	loadAsync(url, onProgress) {
		const scope = this;
		return new Promise(function(resolve, reject) {
			scope.load(url, resolve, onProgress, reject);
		});
	}
	/**
	* This method needs to be implemented by all concrete loaders. It holds the
	* logic for parsing the asset into three.js entities.
	*
	* @abstract
	* @param {any} data - The data to parse.
	*/
	parse() {}
	/**
	* Sets the `crossOrigin` String to implement CORS for loading the URL
	* from a different domain that allows CORS.
	*
	* @param {string} crossOrigin - The `crossOrigin` value.
	* @return {Loader} A reference to this instance.
	*/
	setCrossOrigin(crossOrigin) {
		this.crossOrigin = crossOrigin;
		return this;
	}
	/**
	* Whether `fetch()` requests include credentials such as cookies, authorization
	* headers or TLS client certificates on cross-origin requests, see [Request.credentials](https://developer.mozilla.org/en-US/docs/Web/API/Request/credentials).
	*
	* Note: This setting has no effect if you are loading files locally or from the same domain.
	* Loaders using `HTMLImageElement` (e.g. {@link ImageLoader} or {@link TextureLoader}) ignore it,
	* use {@link Loader#setCrossOrigin} with `'use-credentials'` instead.
	*
	* @param {boolean} value - The `withCredentials` value.
	* @return {Loader} A reference to this instance.
	*/
	setWithCredentials(value) {
		this.withCredentials = value;
		return this;
	}
	/**
	* Sets the base path for the asset.
	*
	* @param {string} path - The base path.
	* @return {Loader} A reference to this instance.
	*/
	setPath(path) {
		this.path = path;
		return this;
	}
	/**
	* Sets the base path for dependent resources like textures.
	*
	* @param {string} resourcePath - The resource path.
	* @return {Loader} A reference to this instance.
	*/
	setResourcePath(resourcePath) {
		this.resourcePath = resourcePath;
		return this;
	}
	/**
	* Sets the given request header.
	*
	* @param {Object} requestHeader - A [request header](https://developer.mozilla.org/en-US/docs/Glossary/Request_header)
	* for configuring the HTTP request.
	* @return {Loader} A reference to this instance.
	*/
	setRequestHeader(requestHeader) {
		this.requestHeader = requestHeader;
		return this;
	}
	/**
	* Sets a browser scheduling hint. Browsers may ignore this hint.
	* Internally created loaders inherit it. Loaders supplied by the application
	* (for example decoder loaders or loading manager handlers) retain their own settings.
	*
	* @param {('high'|'low'|'auto')} value - The request priority hint.
	* @return {Loader} A reference to this instance.
	*/
	setPriority(value) {
		this.priority = value;
		return this;
	}
	/**
	* Sets the HTTP cache mode for fetch requests. `no-cache` revalidates cached
	* responses; `no-store` bypasses the HTTP cache. This does not affect
	* {@link Cache} or image element requests.
	*
	* @param {('default'|'no-store'|'reload'|'no-cache'|'force-cache')} value - The HTTP cache mode.
	* @return {Loader} A reference to this instance.
	*/
	setCache(value) {
		this.cache = value;
		return this;
	}
	/**
	* This method can be implemented in loaders for aborting ongoing requests.
	*
	* @abstract
	* @return {Loader} A reference to this instance.
	*/
	abort() {
		return this;
	}
};
/**
* Callback for onProgress in loaders.
*
* @callback onProgressCallback
* @param {ProgressEvent} event - An instance of `ProgressEvent` that represents the current loading status.
*/
/**
* Callback for onError in loaders.
*
* @callback onErrorCallback
* @param {Error} error - The error which occurred during the loading process.
*/
/**
* The default material name that is used by loaders
* when creating materials for loaded 3D objects.
*
* Note: Not all loaders might honor this setting.
*
* @static
* @type {string}
* @default '__DEFAULT'
*/
Loader.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const _RESERVED_CHARS_RE = "\\[\\]\\.:\\/";
const _reservedRe = /* @__PURE__ */ new RegExp("[\\[\\]\\.:\\/]", "g");
const _wordChar = "[^\\[\\]\\.:\\/]";
const _wordCharOrDot = "[^" + _RESERVED_CHARS_RE.replace("\\.", "") + "]";
const _directoryRe = /*@__PURE__*/ /((?:WC+[\/:])*)/.source.replace("WC", _wordChar);
const _nodeRe = /*@__PURE__*/ /(WCOD+)?/.source.replace("WCOD", _wordCharOrDot);
const _objectRe = /*@__PURE__*/ /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", _wordChar);
const _propertyRe = /*@__PURE__*/ /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", _wordChar);
const _trackRe = new RegExp("^" + _directoryRe + _nodeRe + _objectRe + _propertyRe + "$");
const _supportedObjectNames = [
	"material",
	"materials",
	"bones",
	"map"
];
const _unsafeKeys = [
	"__proto__",
	"constructor",
	"prototype"
];
var Composite = class {
	constructor(targetGroup, path, optionalParsedPath) {
		const parsedPath = optionalParsedPath || PropertyBinding.parseTrackName(path);
		this._targetGroup = targetGroup;
		this._bindings = targetGroup.subscribe_(path, parsedPath);
	}
	getValue(array, offset) {
		this.bind();
		const firstValidIndex = this._targetGroup.nCachedObjects_, binding = this._bindings[firstValidIndex];
		if (binding !== void 0) binding.getValue(array, offset);
	}
	setValue(array, offset) {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].setValue(array, offset);
	}
	bind() {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].bind();
	}
	unbind() {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].unbind();
	}
};
/**
* This holds a reference to a real property in the scene graph; used internally.
*/
var PropertyBinding = class PropertyBinding {
	/**
	* Constructs a new property binding.
	*
	* @param {Object} rootNode - The root node.
	* @param {string} path - The path.
	* @param {?Object} [parsedPath] - The parsed path.
	*/
	constructor(rootNode, path, parsedPath) {
		/**
		* The object path to the animated property.
		*
		* @type {string}
		*/
		this.path = path;
		/**
		* An object holding information about the path.
		*
		* @type {Object}
		*/
		this.parsedPath = parsedPath || PropertyBinding.parseTrackName(path);
		/**
		* The object owns the animated property.
		*
		* @type {?Object}
		*/
		this.node = PropertyBinding.findNode(rootNode, this.parsedPath.nodeName);
		/**
		* The root node.
		*
		* @type {Object3D|Skeleton}
		*/
		this.rootNode = rootNode;
		this.getValue = this._getValue_unbound;
		this.setValue = this._setValue_unbound;
	}
	/**
	* Factory method for creating a property binding from the given parameters.
	*
	* @static
	* @param {Object} root - The root node.
	* @param {string} path - The path.
	* @param {?Object} [parsedPath] - The parsed path.
	* @return {PropertyBinding|Composite} The created property binding or composite.
	*/
	static create(root, path, parsedPath) {
		if (!(root && root.isAnimationObjectGroup)) return new PropertyBinding(root, path, parsedPath);
		else return new PropertyBinding.Composite(root, path, parsedPath);
	}
	/**
	* Replaces spaces with underscores and removes unsupported characters from
	* node names, to ensure compatibility with parseTrackName().
	*
	* @param {string} name - Node name to be sanitized.
	* @return {string} The sanitized node name.
	*/
	static sanitizeNodeName(name) {
		return name.replace(/\s/g, "_").replace(_reservedRe, "");
	}
	/**
	* Parses the given track name (an object path to an animated property) and
	* returns an object with information about the path. Matches strings in the following forms:
	*
	* - nodeName.property
	* - nodeName.property[accessor]
	* - nodeName.material.property[accessor]
	* - uuid.property[accessor]
	* - uuid.objectName[objectIndex].propertyName[propertyIndex]
	* - parentName/nodeName.property
	* - parentName/parentName/nodeName.property[index]
	* - .bones[Armature.DEF_cog].position
	* - scene:helium_balloon_model:helium_balloon_model.position
	*
	* @static
	* @param {string} trackName - The track name to parse.
	* @return {Object} The parsed track name as an object.
	*/
	static parseTrackName(trackName) {
		const matches = _trackRe.exec(trackName);
		if (matches === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + trackName);
		const results = {
			nodeName: matches[2],
			objectName: matches[3],
			objectIndex: matches[4],
			propertyName: matches[5],
			propertyIndex: matches[6]
		};
		const lastDot = results.nodeName && results.nodeName.lastIndexOf(".");
		if (lastDot !== void 0 && lastDot !== -1) {
			const objectName = results.nodeName.substring(lastDot + 1);
			if (_supportedObjectNames.indexOf(objectName) !== -1) {
				results.nodeName = results.nodeName.substring(0, lastDot);
				results.objectName = objectName;
			}
		}
		if (results.propertyName === null || results.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + trackName);
		return results;
	}
	/**
	* Searches for a node in the hierarchy of the given root object by the given
	* node name.
	*
	* @static
	* @param {Object} root - The root object.
	* @param {string|number} nodeName - The name of the node.
	* @return {?Object} The found node. Returns `null` if no object was found.
	*/
	static findNode(root, nodeName) {
		if (nodeName === void 0 || nodeName === "" || nodeName === "." || nodeName === -1 || nodeName === root.name || nodeName === root.uuid) return root;
		if (root.skeleton) {
			const bone = root.skeleton.getBoneByName(nodeName);
			if (bone !== void 0) return bone;
		}
		if (root.children) {
			const searchNodeSubtree = function(children) {
				for (let i = 0; i < children.length; i++) {
					const childNode = children[i];
					if (childNode.name === nodeName || childNode.uuid === nodeName) return childNode;
					const result = searchNodeSubtree(childNode.children);
					if (result) return result;
				}
				return null;
			};
			const subTreeNode = searchNodeSubtree(root.children);
			if (subTreeNode) return subTreeNode;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(buffer, offset) {
		buffer[offset] = this.targetObject[this.propertyName];
	}
	_getValue_array(buffer, offset) {
		const source = this.resolvedProperty;
		for (let i = 0, n = source.length; i !== n; ++i) buffer[offset++] = source[i];
	}
	_getValue_arrayElement(buffer, offset) {
		buffer[offset] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(buffer, offset) {
		this.resolvedProperty.toArray(buffer, offset);
	}
	_setValue_direct(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
	}
	_setValue_direct_setNeedsUpdate(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
		this.targetObject.needsUpdate = true;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_array(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
	}
	_setValue_array_setNeedsUpdate(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
		this.targetObject.needsUpdate = true;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_arrayElement(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
	}
	_setValue_arrayElement_setNeedsUpdate(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
		this.targetObject.needsUpdate = true;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_fromArray(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
	}
	_setValue_fromArray_setNeedsUpdate(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
		this.targetObject.needsUpdate = true;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_getValue_unbound(targetArray, offset) {
		this.bind();
		this.getValue(targetArray, offset);
	}
	_setValue_unbound(sourceArray, offset) {
		this.bind();
		this.setValue(sourceArray, offset);
	}
	/**
	* Creates a getter / setter pair for the property tracked by this binding.
	*/
	bind() {
		let targetObject = this.node;
		const parsedPath = this.parsedPath;
		const objectName = parsedPath.objectName;
		const propertyName = parsedPath.propertyName;
		let propertyIndex = parsedPath.propertyIndex;
		if (!targetObject) {
			targetObject = PropertyBinding.findNode(this.rootNode, parsedPath.nodeName);
			this.node = targetObject;
		}
		this.getValue = this._getValue_unavailable;
		this.setValue = this._setValue_unavailable;
		if (!targetObject) {
			warn("PropertyBinding: No target node found for track: " + this.path + ".");
			return;
		}
		if (_unsafeKeys.includes(objectName) || _unsafeKeys.includes(parsedPath.objectIndex) || _unsafeKeys.includes(propertyName) || _unsafeKeys.includes(propertyIndex)) {
			error("PropertyBinding: Can not bind to unsafe property for track: " + this.path + ".");
			return;
		}
		if (objectName) {
			let objectIndex = parsedPath.objectIndex;
			switch (objectName) {
				case "materials":
					if (!targetObject.material) {
						error("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!targetObject.material.materials) {
						error("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					targetObject = targetObject.material.materials;
					break;
				case "bones":
					if (!targetObject.skeleton) {
						error("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					targetObject = targetObject.skeleton.bones;
					for (let i = 0; i < targetObject.length; i++) if (targetObject[i].name === objectIndex) {
						objectIndex = i;
						break;
					}
					break;
				case "map":
					if ("map" in targetObject) {
						targetObject = targetObject.map;
						break;
					}
					if (!targetObject.material) {
						error("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!targetObject.material.map) {
						error("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						return;
					}
					targetObject = targetObject.material.map;
					break;
				default:
					if (targetObject[objectName] === void 0) {
						error("PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					targetObject = targetObject[objectName];
			}
			if (objectIndex !== void 0) {
				if (targetObject[objectIndex] === void 0) {
					error("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, targetObject);
					return;
				}
				targetObject = targetObject[objectIndex];
			}
		}
		const nodeProperty = targetObject[propertyName];
		if (nodeProperty === void 0) {
			error("PropertyBinding: Trying to update property for track: " + parsedPath.nodeName + "." + propertyName + " but it wasn't found.", targetObject);
			return;
		}
		let versioning = this.Versioning.None;
		this.targetObject = targetObject;
		if (targetObject.isMaterial === true) versioning = this.Versioning.NeedsUpdate;
		else if (targetObject.isObject3D === true) versioning = this.Versioning.MatrixWorldNeedsUpdate;
		let bindingType = this.BindingType.Direct;
		if (propertyIndex !== void 0) {
			if (propertyName === "morphTargetInfluences") {
				if (!targetObject.geometry) {
					error("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (!targetObject.geometry.morphAttributes) {
					error("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					return;
				}
				if (targetObject.morphTargetDictionary[propertyIndex] !== void 0) propertyIndex = targetObject.morphTargetDictionary[propertyIndex];
			}
			if (nodeProperty[propertyIndex] === void 0) {
				error("PropertyBinding: Trying to update property index for track: " + this.path + " but it wasn't found.", targetObject);
				return;
			}
			bindingType = this.BindingType.ArrayElement;
			this.resolvedProperty = nodeProperty;
			this.propertyIndex = propertyIndex;
		} else if (nodeProperty.fromArray !== void 0 && nodeProperty.toArray !== void 0) {
			bindingType = this.BindingType.HasFromToArray;
			this.resolvedProperty = nodeProperty;
		} else if (Array.isArray(nodeProperty)) {
			bindingType = this.BindingType.EntireArray;
			this.resolvedProperty = nodeProperty;
		} else this.propertyName = propertyName;
		this.getValue = this.GetterByBindingType[bindingType];
		this.setValue = this.SetterByBindingTypeAndVersioning[bindingType][versioning];
	}
	/**
	* Unbinds the property.
	*/
	unbind() {
		this.node = null;
		this.getValue = this._getValue_unbound;
		this.setValue = this._setValue_unbound;
	}
};
PropertyBinding.Composite = Composite;
PropertyBinding.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
};
PropertyBinding.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
};
PropertyBinding.prototype.GetterByBindingType = [
	PropertyBinding.prototype._getValue_direct,
	PropertyBinding.prototype._getValue_array,
	PropertyBinding.prototype._getValue_arrayElement,
	PropertyBinding.prototype._getValue_toArray
];
PropertyBinding.prototype.SetterByBindingTypeAndVersioning = [
	[
		PropertyBinding.prototype._setValue_direct,
		PropertyBinding.prototype._setValue_direct_setNeedsUpdate,
		PropertyBinding.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_array,
		PropertyBinding.prototype._setValue_array_setNeedsUpdate,
		PropertyBinding.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_arrayElement,
		PropertyBinding.prototype._setValue_arrayElement_setNeedsUpdate,
		PropertyBinding.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_fromArray,
		PropertyBinding.prototype._setValue_fromArray_setNeedsUpdate,
		PropertyBinding.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
];
/**
* Represents a 2x2 matrix.
*
* A Note on Row-Major and Column-Major Ordering:
*
* The constructor and {@link Matrix2#set} method take arguments in
* [row-major](https://en.wikipedia.org/wiki/Row-_and_column-major_order#Column-major_order)
* order, while internally they are stored in the {@link Matrix2#elements} array in column-major order.
* This means that calling:
* ```js
* const m = new THREE.Matrix2();
* m.set( 11, 12,
*        21, 22 );
* ```
* will result in the elements array containing:
* ```js
* m.elements = [ 11, 21,
*                12, 22 ];
* ```
* and internally all calculations are performed using column-major ordering.
* However, as the actual ordering makes no difference mathematically and
* most people are used to thinking about matrices in row-major order, the
* three.js documentation shows matrices in row-major order. Just bear in
* mind that if you are reading the source code, you'll have to take the
* transpose of any matrices outlined here to make sense of the calculations.
*/
var Matrix2 = class {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.prototype.isMatrix2 = true;
	}
	/**
	* Constructs a new 2x2 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	*/
	constructor(n11, n12, n21, n22) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n21, n22);
	}
	/**
	* Sets this matrix to the 2x2 identity matrix.
	*
	* @return {Matrix2} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 1);
		return this;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix2} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 4; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} n11 - 1-1 matrix element.
	* @param {number} n12 - 1-2 matrix element.
	* @param {number} n21 - 2-1 matrix element.
	* @param {number} n22 - 2-2 matrix element.
	* @return {Matrix2} A reference to this matrix.
	*/
	set(n11, n12, n21, n22) {
		const te = this.elements;
		te[0] = n11;
		te[2] = n12;
		te[1] = n21;
		te[3] = n22;
		return this;
	}
};
if (typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "188" } }));
if (typeof window !== "undefined") {
	if (window.__THREE__) warn("WARNING: Multiple instances of Three.js being imported.");
	else window.__THREE__ = "188";
}
// kanta/mut6q-havop2/geles/qox2n2k.ts
const SKULPTAORIGINO = [-34816, -34816];
const SKULPTADELTAJ = "BQAQAB0AKAAxADoAQABBAEEAQAA8ADcANAAwACsALAAvADMANwA7ADwAPQA+AD4APAA4ADUAMAAqACIAGwATAA4ADQANAAwACwALAAsACQAHAAQAAQD///3/+//7//z///8JABMAHAAmAC0ANAA+AEoAVgBhAGoAbwB0AHsAgACBAIEAgACBAIMAhQCCAHwAdABrAFwASwA+ADoAPgBBAEIARABFAEUARwBIAEUAPgA1ACkAHAAPAA0ADAAMAAsACQAIAAgACAAJAAcAAwAAAP7//v8AAAEAAQD///v/+//7//v/+//7//v/BgATAB8AJwAtADQAPwBKAFUAZAB2AIgAmQCnALIAuACzAKYAmwCTAIkAgQB8AHUAbgBpAGQAXQBVAE4ASgBHAEYATABVAFkAWgBbAFsAWQBYAFUATwBHAEAAOgA2ADMALgAnAB4AFQANAAUA/v/8//z//f///wEAAwADAAMAAgABAAAAAQACAAQABQAFAAYABwAHAAUAAwADAAQABAADAAUADAASABoAIwAtADgAQQBLAFQAWQBcAF8AYwBrAHQAewCBAIgAjACOAI0AjgCTAJoAoACfAJkAkwCJAH8AdgBrAF8AVwBSAE8AUQBXAF0AYABjAGUAaABvAHgAggCMAJEAjgCKAIgAhgCCAH8AfgCDAI8AnQCoALMAvgDIANIA2QDYANgA1ADNAMUAvgC1AKsAoQCWAAcAEQAcACcAMQA6AEEAQwBEAEEAPAA1ADAALQArACwAMAAzADcAOgA7ADsAOgA5ADkAOAA2ADEAKwAjABwAFgAQAAwADQANAA0ACwAKAAgABgADAP///f/7//v/+//7/wQADQAWAB4AJgAsADEAOQBFAFIAXQBkAGgAbQB2AH8AgQCAAH4AfwCFAIgAhQB+AHcAbABgAFMASABBAD4APgA+AD4APQA9AEEAQgA+ADcALAAgABUADgAMAAwADAAMAAsACgAJAAkACgAIAAYABAACAAAA//8AAAAA///8//v/+//7//v/+//7//7/CgAVAB4AJAAtADoARQBOAFoAbAB8AIsAmwCqALMArgChAJkAkwCJAIAAegB0AG0AaQBlAF0AVQBQAFAATwBQAFYAXQBiAGUAZwBmAGMAXwBaAFMASwBDADwANwAzAC4AKAAfABYADQAEAP7//f/8//7/AAACAAQABAADAAEAAAD/////AQADAAQABAAGAAgACQAIAAcABgAHAAYABwANABMAGQAhACsANAA+AEcAUABXAFoAXABgAGcAcQB8AIQAiwCSAJYAlQCSAJUAmwCfAKIAngCWAI4AhQB9AHYAawBeAFYAUABNAFEAWABfAGEAYABjAGgAcAB6AIUAjACNAIoAhgCDAIAAeQB1AHYAfwCNAJsAqQC2AMEAyQDRANcA1wDXANMAzQDIAMAAswCmAJ8AlwAIABIAHAAmAC8AOQBAAEIAQQBAADwANgAyADEAMQAyADQANgA4ADgANwA3ADYANgA3ADgANgAxACoAIgAbABUAEQAOAAwADQAOAAwACQAHAAQAAQD9//z/+//7//v/AAAIABIAGwAhACcAKwAvADUAQQBOAFcAWwBdAGMAcgCCAIYAgwCBAIMAigCPAI0AhwB9AHEAZQBbAFEARwBBAD4APAA5ADcANwA7ADwANwAvACQAGQAPAA0ADQANAA0ADQAMAAsACgAKAAsACgAIAAcABAAAAP7///////7//f/8//v/+//7//v/+//7/wMADgAYACAAKgA3AEEASABSAGIAcwCBAJAAogCsAKkAnwCYAJEAhgB9AHYAcQBrAGgAZQBeAFYAUwBVAFYAWABfAGcAbABvAHAAbgBqAGYAXwBXAE8ARwBAADoAMwAtACcAIAAWAAwAAgD+//3//f///wIABQAGAAYABQACAAAA///+/wAAAgADAAMABgAJAAwADAAKAAoACgAOABEAFwAdACMAKgA0ADwARABLAFIAVgBZAF4AZABpAHMAfwCJAJEAmQCdAJwAnACfAKIAowCkAKAAlgCMAIEAegB0AGkAXABTAE0ATABRAFgAXwBiAGEAZABrAHMAfACFAIkAiwCKAIYAgQB7AHMAbwBzAH0AigCVAKMAsgC9AMYAzQDRANIA0wDRAM0AygDBALEAowCcAJUACAATABwAJAArADQAPAA+AD0APAA5ADYAMwAyADMANgA4ADoAOAA2ADQAMwAyADMANQA2ADQALwApACEAGgAVABEADgAMAAwADgANAAoABwADAAAA/f/8//v/+/8BAAgADgAWAB8AJQApAC0ALwA0AD8ATABTAFUAWABfAHIAhQCJAIkAiACJAJAAlQCUAI0AgQBzAGgAXwBVAEoAQgA+ADsANgAxADEANAA0ADAAKAAeABUADgANAA4ADgANAA0ADQALAAoACwALAAsACQAHAAQAAQD+//3//f/+//7//f/7//v/+//7//v/+//+/woAFQAeACcAMQA7AEUATwBeAG4AewCJAJkApACjAJ4AmACPAIQAewB3AHMAbwBqAGYAYABbAFoAXABdAF8AZwBwAHUAeAB4AHQAcABrAGQAWwBSAEoARAA9ADUALQAlAB4AFAAJAP///f/8//3/AAADAAcACAAIAAcABAACAAAAAAAAAAIAAgADAAcACwANAA4ADwASABUAGAAcACEAKAAvADcAPgBEAEoATgBSAFUAWQBgAGcAbAB2AIIAjQCVAJ0AogCkAKgAqwCpAKYApQCgAJUAigCAAHoAcwBnAFoAUABKAEsAUQBXAF4AYwBjAGUAagBzAHwAgQCFAIoAjACGAH0AdQBvAG4AcwB8AIQAiwCYAKcAswC+AMYAyQDKAM0AzADJAMcAwACyAKUAnACTAAgAEgAbACEAKAAvADYAOgA6ADoAOAA1ADMAMgAzADQANgA4ADcAMwAwAC8ALgAvADEAMQAvACwAJwAgABoAFQASAA8ADAALAA0ADQALAAgABAAAAP3//P///wUADAARABYAGwAiACgALQAyADQAOABAAEoAUABVAFkAYgByAIEAhgCJAIsAjACQAJQAkQCJAH8AcwBoAF8AVwBOAEQAPQA3ADEALAAqAC0ALQApACIAGQASAA8ADgAOAA8ADwAPAA4ADAALAAwADAALAAkABwAFAAEA/v/8//z//f/+/////v/7//v/+//7//v/+/8HABIAHAAkACwANgBCAE4AWwBpAHYAhACTAJwAmwCZAJUAjACCAH8AfwB9AHgAcABpAGMAYABiAGUAZQBnAHAAewCBAIMAgQB6AHQAbwBmAFwAVABNAEYAPgA1ACwAIgAaABAABQD9//z//f///wEABQAIAAoACQAIAAYABAADAAIAAwAEAAUABgAKAA8AEgAVABgAGwAfACIAJQArADMAOwBCAEYASQBNAFIAVABXAFsAYgBpAHEAfQCJAJIAlwCeAKYArgC0ALUArwCpAKUAngCSAIYAfgB6AHQAaQBcAFIATQBOAFMAWQBdAGAAXwBfAGQAbQB3AHwAgwCLAI0AhgB9AHUAcABwAHMAeQB+AIIAjACbAKcAsgC7AL4AwQDGAMcAwwC+ALoAtACqAJ8AlQAJABEAGAAeACUALAAwADQANwA3ADYANQAzADMAMwAyADEAMgAxAC0AKgAqACsAKwAsACwAKgAoACQAHwAZABUAFAARAA4ADAANAA4ADQALAAYAAQAAAAMABwAOABUAGwAfACMAJwAsADAANAA4ADwAQwBLAFIAVwBdAGQAbwB6AIAAhQCHAIgAiwCMAIkAggB7AHMAagBiAFsAUgBHADwAMgAsACgAJwAoACgAIwAdABYAEAAQAA8ADwAPABAAEAAPAA0ADAAMAAwACwAKAAgABQABAP3/+//7//z//v8AAP///f/7//v/+//7//v/AgAOABgAIAAoADMAQABNAFgAYgBuAH4AjgCWAJUAkgCOAIgAhQCIAIwAiQCBAHkAcQBqAGkAawBuAG8AcgB7AIUAigCKAIQAewB0AG8AZgBbAFIATABFADsAMgAoAB4AFAAKAAEA+//7//3///8CAAUABwAJAAkACAAHAAcABgAGAAYABwAIAAsAEAAWABoAHgAhACQAJwAqAC4AMwA7AEUASgBMAE4AUQBUAFYAWQBcAGIAbQB6AIcAkACWAJgAnACoALQAuwC6ALIAqwClAJwAjwCDAHwAeABzAGwAYwBbAFQAUgBWAFkAWQBYAFYAVgBdAGcAcAB3AIEAigCLAIQAfwB6AHYAcwBzAHYAegB8AIQAkQCcAKUArQCzALkAvwDAALsAtQCzALIAqwCiAJsACQAOABMAGgAhACcAKgAuADEAMwA0ADQAMwAzADEALgAtAC4ALQApACUAJgApACkAKAAmACUAJAAhAB0AFwAUABIAEQAPAA0ADgAOAA4ADQAMAAoACQAKAA4AFAAbACMAKAAqAC0AMgA1ADYAOgBDAEsAUgBYAF0AYQBmAG0AdgB+AIQAhgCFAIYAhgCDAH4AegB1AG8AaABgAFUASgA+ADQALQAqACkAKAAkAB4AGAATABEAEQAQABAAEAAQABAADgANAA0ADQANAAwACwAIAAQA///7//v/+//8//7///8AAP7//f/8//v/+//7//7/CgATABsAJAAwAD4ASwBVAFwAZwB3AIcAjwCQAI0AiACEAIYAjgCVAJIAiQCCAHwAdwB2AHcAdgB3AH4AhgCNAJEAjgCFAHoAcgBvAGgAWwBQAEoARAA5AC8AJQAbABAABgD+//v/+//8////AgADAAQABgAGAAYABwAHAAgACAAIAAoADQAQABYAHgAjACgAKwAuADEANAA3ADwARQBOAFEAUgBTAFUAVwBYAFoAWwBhAHAAgACMAJIAlgCVAJcAowCzALsAugCxAKgAoQCXAIwAhAB/AHcAcABsAGkAYgBZAFUAWABYAFQAUQBPAFIAWQBjAG0AdwCCAIkAiQCFAIEAfgB6AHYAdQB2AHcAeAB+AIkAlACdAKQAqwCxALQAswCwAK0AqwCqAKcAoQCeAAgACwAOABUAGwAgACMAJgAqAC0AMAAxADIAMQAuACsAKQAqACsAJwAkACUAJgAlACMAIQAhAB8AHQAZABQAEAAOAA0ADQANAA4AEAARABIAEgARABEAEQAUABkAIQAqAC4ALgAyADkAPQA+AEQATgBWAFkAXwBkAGcAaQBvAHgAgACIAIoAiACGAIUAgwB/AHwAeQB1AHAAZQBXAEwAQgA6ADQAMAAsACcAIQAaABQAEAARABEAEQAQAA8ADwAPAA4ADgAOAA4ADgANAAsACAACAP3/+//7//v//P/8//7/AAD///7//f/8//v/+//7/wcAEgAbACMALQA7AEgATwBUAF8AcAB/AIUAiACKAIcAhQCJAJMAnACaAJAAiQCGAIQAgwCBAHwAfQCHAJAAlACUAJAAiAB9AHUAcQBrAF8AUQBJAEMAOQAuACMAGQAPAAUA/f/7//v//P/+/wAAAAAAAAIAAgACAAQABgAHAAoADQAQABMAFgAdACUALAAyADYAOQA8AD8AQgBIAFAAVgBXAFgAWQBZAFkAWwBeAGAAZgB0AIEAhwCMAI8AkACUAJ8ArgC5ALkArwClAJ0AlQCNAIcAggB3AG4AbABrAGQAWwBWAFYAVgBRAE8AUABVAFwAZABvAHoAhACMAJAAjQCIAIQAgAB7AHkAeAB2AHQAdwB/AIkAkQCaAKEApgCnAKYApQCjAKEAnwCdAJkAlQAHAAkADAARABcAGgAcAB4AIgAmACkAKwAtAC4ALQAsACkAKAAoACcAJAAjACIAIAAeAB0AGwAZABYAEwAPAAsACgAKAAsADQAPABEAFAAWABgAGQAbABsAHAAhACkALwAxADIANwA/AEQASABOAFUAWABaAF8AZwBsAG8AdQB9AIUAjACNAIwAiQCFAIQAgQB9AHoAeAB0AGkAWgBOAEYAQAA6ADUALgAnACAAGQATAA4AEAARABEAEAAPAA8AEAAQABAADwAOAA4ADAAKAAYAAQD7//v/+//7//v/+//8///////+//7//f/7//v/+/8GABIAGgAhACkANABAAEcASwBWAGkAeAB/AIQAiQCLAI4AlACaAKEAoACWAI8AjwCOAI4AiwCEAIMAjQCWAJYAkwCPAIoAgwB8AHUAbwBjAFQASwBEADkALQAjABkAEAAGAP3/+//7//z//f/+//7//f/9//z//v8BAAUACQAOABIAFwAaAB4AJQAuADUAOwBAAEMARQBJAE4AVABbAF8AXwBeAF0AWwBcAGAAZQBqAHAAdwB9AH8AggCIAI4AlwCiAK4AtwC2AK8ApwChAJsAlACLAIQAegByAG8AbQBnAF8AWABVAFMAUABRAFYAXABhAGkAdAB+AIgAkwCZAJYAkQCNAIgAgwB/AHgAcQBuAHAAdAB5AH4AhwCRAJkAnwChAJ0AmACVAJUAkwCNAIUABgAHAAoADQARABMAFAAXABsAIAAjACUAJgAqACwALAAqACkAJgAkACEAHwAeAB0AGgAYABUAEwAQAA4ACgAIAAcACQAKAAwADwASABYAHAAgACMAJwAnACgALAAxADUANgA4AD0AQwBIAEwAUQBTAFQAWABfAGcAbABwAHkAggCJAI0AjgCOAIsAhgCFAIEAegB3AHUAcQBoAFwAUQBJAEIAPQA4ADEAKAAiABsAEwAOAA8AEAAQAA8AEAARABIAEwASABAADwAOAAsACQAFAAAA+//7//v/+//7//v/+//9//7//v/+//7//P/7//v/BAAQABgAHwAlAC4AOAA/AEUAUABhAHEAewCDAIkAjACTAJ4AowCoAKYAnQCWAJYAlwCXAJQAjQCKAJEAlgCUAI8AjACIAIQAgAB7AHMAaABbAE8ARgA7ADAAJQAbABIACAD///v/+//7//z//P/8//v/+//7//z/AwAJAA4AEwAYAB0AIQAmAC4ANwA/AEUASABKAE0AUQBYAGAAZgBoAGcAZQBjAGIAYwBoAG4AcQBzAHcAeQB5AH0AhwCSAJ0ApwCvALEArwCsAKYAowCeAJYAjQCFAH4AeQB1AG8AaABhAFoAVABRAFEAVgBfAGYAaQBxAH4AigCUAJsAnQCaAJYAkwCOAIkAgQBzAGgAZgBqAG4AbwBuAHQAfwCIAJMAmgCVAIsAhwCIAIcAgAB2AAYABwAHAAgACgALAA0AEQAWAB0AIAAhACMAJgAoACkAKQApACUAHwAbABoAGwAaABcAFAAQAA4ADQALAAkACAAJAAkACQALABAAFAAaACEAKAAuADIAMgAyADQAOAA6ADsAPQBBAEUASABLAE8ATwBSAFoAYgBoAGsAcgB8AIYAigCMAI4AjwCMAIcAgwB9AHQAbwBtAGgAYQBaAFMATQBFAD4AOgAzACsAIwAcABMADgAOAA8ADwAOAA8AEQATABMAEgARAA8ADQAKAAcAAwD+//v/+//7//v/+//7//v/+//9//7///////7//P/7/wEADQAWAB4AJQAsADQAOwBBAEoAVwBlAHMAfwCGAIkAkgCfAKcAqgCpAKIAnQCeAKEAoQCcAJUAkwCWAJcAkwCOAIoAhwCEAIIAgAB5AHAAYwBVAEkAPwA0ACkAHgAUAAoAAgD+//v/+//7//v/+//7//v/+/8AAAcADQATABoAIAAlACkALgA3AEMATABRAFMAVQBYAFwAYgBrAHEAcABsAGoAagBrAGwAbwByAHEAcABxAHIAcwB7AIsAmgCjAKgAqQCmAKQApAChAJ8AmgCSAIoAgwB+AHwAdwBtAGUAYABbAFQAUABSAFkAZABtAHMAfQCKAJYAoACiAJ8AnQCaAJUAjwCIAH0AbABfAF4AZABpAGkAZgBoAG8AdwCDAIwAiAB+AHoAeQB3AHIAagAHAAYABQAEAAMABAAIAA0AFAAaAB8AIgAjACQAJgAnACcAJgAgABkAFgAXABgAFwATABAADgAMAAsACwALAAwADQAMAAsADQATABgAHwAnAC8ANgA6ADkAOAA7AD0APQA8AD0AQQBFAEUARgBJAEoATwBZAGIAZgBsAHYAgQCHAIkAiQCKAIoAhwCEAH4AcwBoAGQAYgBeAFsAWQBYAFIASQBCADwANQAtACUAHQAUAA8ADgAOAA0ADAAMAA4AEAARABAADwAOAAsACAAFAAIA/v/7//v/+//7//v/+//7//v//P/+////AAAAAP7//f/+/woAEwAdACQAKwAwADYAOwBCAE0AWwBqAHkAhACJAI8AmgCjAKkArACpAKYApgCmAKUAogCbAJgAmgCbAJYAjgCKAIgAhgCEAIEAewBzAGkAWwBNAEMAOAArACAAFgANAAcABAABAP///f/9//z//P/9/wEABwAMABIAGgAiACoAMAA1ADsARABRAFwAYQBjAGYAaQBqAG8AdwB8AHkAcwBxAHAAcQBxAHAAbwBpAGUAZABlAGkAdwCNAJ4ApgCnAKMAnQCaAJsAmQCVAJAAigCCAH0AfAB9AHcAawBjAF4AWQBVAFQAVgBcAGUAbwB5AIYAkgCdAKYApgCjAKAAmwCTAIoAggB3AGYAWQBXAFsAXQBdAF0AXwBiAGcAcAB4AHcAcgBvAG0AaQBjAFwACAAGAAMAAQD//wAAAwAJABAAFwAdACEAJAAlACYAJgAjAB8AGAATABMAFgAVABMAEAAOAA0ADAAMAA0ADwARABEAEQARABMAGAAeACUALQA2ADwAPwA+AD4AQQBCAEAAOwA6AD0AQQBAAEAAQwBHAEwAVABbAGAAagB5AIQAiQCJAIcAggB+AHwAewB1AGgAXgBaAFoAWgBaAFsAWgBUAE0ARgA/ADcALwAnAB8AFQAQAA4ADAALAAkACAAJAAwADgAOAA0ADAAKAAcABgAEAAAA/f/7//v/+//7//v/+//7//z//v8BAAIAAgAAAP7//f8GABAAGQAgACUAKwAxADcAPQBIAFYAZQB1AIQAiwCNAJIAmwCkAKwArgCsAKgAowChAKAAmwCWAJgAmwCWAI4AigCJAIYAhAB/AHgAcwBsAGAAUwBHADoALAAhABkAEwANAAoABwAFAAQAAwACAAEAAwAHAA4AFAAbACQALgA3AD8ARgBNAFUAYABrAHAAdAB4AHkAdwB5AIAAhQCCAHwAeQB2AHQAcwBwAGkAXwBXAFUAVgBdAG8AhgCZAKIAogCdAJUAkQCQAI0AiACDAH4AeQB3AHoAewB1AG0AZQBeAFkAWQBcAF4AYQBnAG4AegCJAJYAoQCpAKoAqACkAJ0AkgCHAH0AcABiAFcAUwBSAE8ASwBMAE4AUQBUAFoAYABiAGEAXwBeAFsAVwBRAAoABgACAP///f/9/wAABgANABUAHAAhACUAJgAlACQAHwAYABIAEAATABYAFQASABEAEAAOAA0ADgAQABMAFAAVABYAFgAaAB8AJQAsADUAPQBCAEMAQwBEAEUARABAADsAOgA7AD4APQA8AEAARwBMAE8AUwBaAGUAdQCBAIcAigCHAH4AeAB3AHYAcQBoAF8AWwBaAFwAXQBdAFsAVQBOAEgAQgA7ADIAKgAgABUADwAMAAkABwAFAAQABAAHAAoACwALAAoACAAHAAYABQADAAAA/f/7//v/+//7//v/+//8/wAAAwADAAIAAAD+//z/AgAMABQAGgAgACgALwA0ADsARwBVAGIAcgCEAI4AjQCNAJIAmgCjAKkAqQCkAJ0AmwCZAJMAkACSAJQAjwCJAIgAhwCEAH8AegB1AHEAbgBlAFkASwA9ADAAJwAgABoAFgASABAADgAMAAoACAAIAAoADQAUAB0AJgA0AEAASgBTAFoAYQBoAHEAegCAAIMAhgCDAH4AfQCDAIYAhQCBAH4AegB3AHUAbgBjAFgATgBKAEwAVQBnAHwAjQCXAJkAlQCOAIcAggB9AHkAdgB1AHIAcgB0AHQAbwBrAGUAYABdAF4AYwBmAGkAbABxAHsAigCZAKQAqgCqAKkAowCbAJIAhwB7AG0AYABXAFMATgBEADsAOAA5ADoAPgBFAEsATgBNAEwASwBKAEcAQwAMAAgAAwD+//v/+//+/wQACwATABsAIwAoACkAJgAjAB4AFwASABEAEwAXABcAFgAWABQAEgAQABEAEwAVABcAGAAaABwAIQAoAC4ANQA8AEIARQBGAEUARABDAEEAPQA6ADkAOgA8AD0AOwA+AEQASABLAE8AUwBcAGoAdwCBAIYAgwB6AHUAdABzAHAAbABoAGQAXwBdAF4AXQBaAFQATgBJAEQAPQA0ACkAHQASAAsACgAGAAQAAgD/////AwAGAAgACQAJAAcABgAGAAYABAABAP///P/7//v/+//7//v//f8BAAQABAACAAAA/f/7//7/CAARABgAHgAlACwAMgA6AEYAUgBdAG4AggCOAJAAkQCTAJYAmwChAKIAngCaAJcAkgCKAIYAhgCFAIIAfwCAAIEAgAB7AHQAcABvAG4AagBhAFMARQA6ADIAKgAjAB8AGwAZABgAFgATABEAEQASABUAHQAmADIAQgBTAF8AZwBsAHEAeACAAIcAjACOAI4AigCDAIAAgACAAIEAgQB+AHwAeQBzAGgAXgBTAEgARQBLAFYAYgBwAH4AigCPAI0AiAB+AHEAagBoAGoAbQBtAGwAbABrAGgAZQBkAGIAYQBjAGgAbABxAHUAeQCBAI0AmwClAKcApQCiAJsAlACMAIIAeABsAGAAWABUAEwAPwA0AC4AKgAoACsAMgA5ADwAPAA7ADoAOQA2ADMADQAKAAUA///8//v//f8CAAkAEgAaACMAKgArACkAJQAgABoAFQASABUAGwAcAB0AHQAaABcAFQAVABYAFwAZABsAHgAjACoAMQA3ADwAQQBGAEcARgBDAEAAPgA8ADgANgA0ADQANwA6ADoAOwA/AEIARgBKAEwAUgBeAGsAdAB4AHYAcABrAGsAawBrAGsAagBnAGEAXQBbAFkAVQBQAEwASQBEADwAMgAmABkADgAHAAgABgAEAAEA/v/9/wAAAgAEAAYABgAFAAQAAwAEAAQAAgAAAP7//f/8//z//P/9//7/AQAEAAQAAgD///v/+//7/wQADgAWAB0AJQAsADIAOgBFAFAAWQBqAH8AjQCUAJkAnACeAKIApQCkAJ4AmgCXAI4AgwB8AHcAcQBvAHIAdgB7AH8AegBxAGwAbABvAHEAbQBhAFQASQBAADcALwApACQAIQAgAB8AHAAaABoAGwAfACcALwA6AEwAYABtAHQAdwB5AH4AhQCKAI4AkACQAI0AhwCCAHwAeQB7AHwAeQB5AHUAawBeAFcAUABIAEcATwBXAF4AZABwAH8AhgCFAIAAdABjAFoAWgBgAGUAZwBnAGcAZgBjAGEAZABlAGUAaABtAHIAeAB/AIYAjgCXAKAApgClAKAAmwCTAIsAggB5AHIAawBjAFsAVABJADwAMgAqACMAHwAgACQAKwAuAC4ALQArACoAKAAmABAADAAHAAEA/P/7//z/AQAIABAAGAAgACYAKQAqACgAIgAdABkAFgAaACEAIwAlACQAIAAcABsAGgAaABsAHAAeACIAJwAuADUAOgA+AEIARQBFAEMAQAA9ADsANwAzADAALgAtAC8AMwA1ADcAOgA8AD4AQgBFAEoAVABfAGMAYwBhAF8AXQBeAF8AYQBjAGUAZABgAFsAVgBSAE0ASQBIAEUAQQA6ADAAIgAWAAwABQAGAAQAAgAAAP7//P/9////AQADAAMAAQD+//7///8BAAIAAQAAAP7//v/+//7///8AAAIABAADAAEA/f/7//v/+////wkAEgAbACMAKgAxADoARQBPAFkAZwB5AIgAkwCcAKMAqACtAK8AqwCjAJ0AmACOAIAAcwBoAGEAYABmAG0AdgB8AHoAcwBtAGwAcgB4AHgAcABlAFgATgBFADwANAAuACkAKQAoACUAIgAgACIAKAAwADgAQgBTAGYAcwB6AHsAegB8AIIAiACKAIkAiQCIAIYAggB8AHYAdAByAHAAcwByAGcAWABSAE8ATABNAFIAVgBYAFsAZgB0AHsAfAB2AGsAXQBVAFYAWwBdAF8AYQBkAGQAXwBgAGUAaQBqAG4AcwB4AIAAiwCWAKAAqACrAKoApgCfAJUAigB/AHQAbABoAGYAYQBZAFEARQA4AC4AJAAbABkAHAAfACIAJAAjACEAHwAdABwAGgAVABAACgADAP7/+//8/wEABwAOABUAGwAhACYAKgApACUAIwAiACEAJAApACsALQAsACcAIgAfAB4AHwAgACAAIgAlACgALQAyADYAOgA+AEAAPwA+AD4APAA4ADIALQAqACcAJQAnACoALQAvADIAMwA0ADcAOgA/AEgAUABSAE4ATQBNAEwATwBUAFcAWQBcAF4AWwBWAFAASgBGAEQAQgBAADwANgAsACAAFAALAAQABAABAP///v/9//v/+//8//7///////z/+//7//v//v///wAAAAD///7//v8AAAEAAgACAAIAAAD///z/+//7//v//P8HABIAGwAjACkAMAA4AEIATQBXAGMAcQCAAI4AnACoALEAtQC0AK4ApgCeAJgAjQB8AGoAXgBZAFkAXQBlAG0AdAB3AHMAbgBvAHYAfAB9AHgAcABlAFkATwBGAD4AOQA2ADUANAAxACwAKAAoAC4ANwA+AEYAUwBkAHEAeAB5AHcAdwB7AH8AgAB+AH0AfgCBAH8AegB0AG4AaABnAGsAbQBlAFgATwBNAE0ATgBRAFQAUwBUAFwAZwBvAHEAawBjAFoAVgBXAFgAVwBaAF4AYABfAFsAXwBoAG0AcgB2AHkAfgCKAJkApACsALQAtgCxAKkAngCOAH0AbwBkAF4AXABaAFcATwBGADsAMAAlABsAFgAXAB0AHgAcABsAGAAXABQAEgAQAA4AHAAWAA4ABwABAP7///8BAAYADAASABcAHQAlACoAKgApACwALwAxADIAMgAzADMAMgAuACkAJAAiACMAJAAlACYAKAAoACoAKwAtADIANwA4ADkAOwA8ADoANAAtACcAJAAgAB4AHwAhACMAJgApACoAKgAqAC0AMQA5AEAAQAA8ADsAPAA9AEIARwBLAE0AUABSAFEATABHAEMAQAA+ADwAOgA3ADAAJwAcABIACQACAAEA///9//v/+//7//v/+//8//z/+//7//v/+//7//v//f/+/////////wAAAAABAAAA///+//z//P/7//v/+//7//v/BwATAB4AJgAtADMAOgBDAEwAVABeAG0AewCKAJwArAC4ALwAtwCxAKsAogCYAIoAeABmAFwAVwBWAFkAXwBlAG4AdQB3AHQAdAB5AH4AfgB6AHYAbgBiAFcATABEAEEAQABBAEIAPgA4ADMAMAAzADwAQwBHAE8AXQBpAHAAcwByAHAAcQBzAHMAcQByAHUAeAB1AG8AaQBkAGAAXwBhAGMAXwBXAE8ASgBIAEoATwBTAFMAUgBXAF4AZABkAF8AWQBWAFYAWABXAFUAWgBfAF8AWgBZAGAAbAB1AHoAfgB/AIUAkwCjAK0AswC8AMEAugCtAJ0AhwBzAGMAVwBPAEwASwBGAD0ANQAtACYAHQAVABUAGQAdABwAFwATABAADQAKAAcABAACACUAHAASAAoABQADAAIABAAIAAwAEAATABoAIwApACwAMAA1ADwAPwA+AD0APAA7ADkANQAvACkAJwAoACkAKQArACsAKQAmACQAJgAsADAAMgA0ADYANwA1AC8AKQAjAB4AGQAWABcAGQAbAB0AHwAgAB4AHQAfACMAKQAvADAALgAsAC4AMQA2ADoAPgBCAEQARQBDAD8APQA7ADkANgA0ADIALwApACIAGQAQAAgAAAD///7//P/7//v/+//7//v/+//7//v/+//7//v/+//7//3//f/+/wAAAQABAAEA///9//v/+//7//v/+//7//v/+//7/wMAEQAeACkAMwA7AEIASQBOAFMAXgBuAH4AjACdAK8AvQDAALsAtwCzAKsAnQCMAHoAawBiAFoAVgBZAF4AZABuAHgAgAB/AHwAfAB9AHsAeAB3AHEAZwBcAFAARgBDAEUASgBLAEUAPwA7ADoAPABBAEcASABOAFgAYQBoAGwAbQBqAGkAagBpAGYAZwBrAGsAZgBfAFgAVQBWAFYAVgBXAFgAVwBTAE0ASABJAE8AVgBXAFUAVwBcAF8AXQBWAFIAUgBUAFcAVwBXAFsAYABdAFgAWgBjAHEAfACBAIIAgwCLAJkApwCvALYAwQDHAMEAsACbAIUAcgBhAE8AQQA7ADoANQAuACcAIwAhABoAEwAUABgAGgAXABEADAAIAAQAAAD9////AAAtACMAGAAQAAsACAAHAAkACgANAA8AEgAXACEAKgAxADgAPwBHAEoASQBIAEYARABBAD0ANgAwAC0ALgAuAC4ALQAsACgAIwAgACMAJwAqACwAMAAxADEALgApACMAHwAaABQAEAAQABEAEgATABQAFAASABEAEgAWABkAHQAhACEAIQAiACYAKgAuADMAOAA7ADsAOQA2ADUANAAyAC8ALQArACgAJAAeABgAEAAJAAAA///+//v/+//7//v/+//7//z/+//7//v/+//7//3//v8AAP////8AAAIAAgABAP///f/7//v/+//7//v/+//7//v/+/8BAA4AHAAqADYAQgBNAFQAVwBZAGEAcgCEAJIAogC0AMEAwwDAAL4AvQC3AKsAmQCHAHoAcABlAF0AXQBiAGkAdACAAIkAiACDAH8AfQB6AHgAdwBwAGUAWgBPAEcARABIAE0ATABDAD0APgBCAEYASABIAEkATQBVAF0AYwBnAGgAZQBiAGEAYABdAF4AYgBgAFkAUQBIAEUASQBMAE0ATgBSAFUAVQBRAEsATABSAFkAWwBaAFsAYABiAF4AVgBRAFAAUgBUAFYAWABbAF0AWwBYAF0AaQB2AIIAiACIAIoAkgCdAKYArwC4AMEAyADDALIAmwCGAHQAYgBLADYALAArACkAJwAjAB8AHgAZABQAEwAUABQAEQALAAYAAQD8//3/AAABAAIAMwApACAAGQAUABAADwAOAA0ADQAPABIAFwAiAC4ANgA9AEYATwBTAFMAUgBQAE0ASgBGAD8AOAA0ADQAMwAwAC0AKwAmACEAHwAgACMAJAAmACoALAAqACcAIgAdABkAFgARAA0ACwAKAAkACQAJAAgABQAEAAYACAALAA4AEgAVABYAFwAaAB4AIgApADAAMwA0ADIAMAAuAC4ALAAqACgAJgAlACIAHgAXABEACgABAAEA/v/7//v/+//7//v//f/+//7//f/+////AAACAAMABAAEAAIAAQACAAEAAQAAAP7/+//7//v/+//7//v/+//7//v/AQANABoAKQA5AEgAVQBeAGIAYwBpAHgAiwCbAKoAugDGAMkAyADHAMcAxQC8AKsAmgCNAIEAdgBtAGgAagByAH0AiACNAIoAhQCAAHwAegB5AHUAbABfAFIASwBGAEMASABMAEgAQAA8AD4ARgBNAE4ATQBMAE4AUwBXAF0AYwBkAGAAXABZAFgAVgBZAFsAWABRAEgAQAA8AD8ARABIAEsATwBTAFQAUQBNAE8AVABaAFwAWgBbAF8AYwBiAFwAVABQAFAAUgBVAFgAWgBaAFkAWQBiAHEAfwCKAJEAkgCUAJoAoACmAK4AtwDAAMYAwwCzAJsAhgB0AGAARwAxACYAIwAkACYAIwAfABsAFgATABEAEQAPAAoABQD///z//v8AAAMABAADADgAMQArACUAHwAaABgAFgASABEAEQAUABsAJwAzADkAQABLAFUAWwBdAF0AWgBXAFMAUABKAEIAPQA5ADYAMQAtACkAJQAgAB4AHgAgACAAIQAkACYAJAAhAB0AGAAUABEADQAKAAcABAADAAEAAAD+//v/+//7//z///8BAAUACAAKAA0AEAAUABkAIAAmACkAKQApACcAJgAmACYAJAAjACIAIwAhAB0AFwAQAAoAAgACAAAA/f/7//v//P/+/wAAAgACAAIAAwAFAAYACAAIAAkACAAGAAQAAgAAAP/////9//v/+//7//v/+//7//v/+//7/wAADAAZACkAOwBKAFgAYABmAGsAcQB/AJIAowCyAMMAzADQANMA0wDTANMAygC4AKYAlwCNAIUAfQB3AHYAfACGAI4AjwCLAIQAfAB1AHEAcABsAGIAVQBKAEUAQgBCAEcASwBHAEEAQABBAEkAUgBVAFQAUwBSAFEAUQBUAFkAWgBYAFUAVABUAFQAVgBXAFUATwBGAEAAPQA9AEIASQBOAFEAVQBTAE8ATABNAFIAVgBXAFYAVgBYAF0AYABdAFUATwBOAFEAVgBbAFwAWwBbAF8AagB6AIcAkgCaAJwAnQCgAKMApwCtALMAvADCAL8AsgCeAIkAdgBfAEYANAApACQAJAAmACQAIAAZABMADwAOAA0ACgAEAP//+//8////AwAGAAYABABCAD4AOQAyACoAJAAiAB8AGwAaABkAGgAeACkAMwA5AEIAUQBcAGQAagBsAGkAYwBfAFwAVwBOAEYAQAA6ADQALgAqACYAIAAcABwAHgAeAB0AHwAgAB8AHAAYABMAEAAMAAoABwADAAAA/v///////f/7//v/+//7//v/+//7//3/AAAFAAoADgASABgAHAAeAB4AHQAcABwAHQAeAB4AHgAfAB8AHgAaABUADwAIAAEAAQAAAAAAAAD//wAAAQADAAYABwAHAAkACgAMAA0ADQAMAAwACQAHAAUAAQD+//3//P/7//v/+//7//v/+//7//v/+//+/woAFwAnADkASQBWAGAAaQBzAH0AigCaAKkAugDLANQA2gDhAOIA4ADdANIAvgCpAJsAkgCPAIwAhwCEAIgAjgCRAJAAjACDAHgAbwBoAGIAXgBXAE0ARQBCAEEAQgBHAEsASQBGAEcASABNAFcAWgBaAFsAWABSAEwATABQAFIAUwBUAFUAVABTAFUAVgBVAFAASABEAEMARABIAE4AUgBUAFUAUgBNAEkASQBLAE4ATwBOAE8ATwBSAFYAVQBRAEwASwBOAFYAXABeAF8AYgBoAHMAgQCNAJgAoQCjAKIAowCkAKgArACwALcAvgC7AK8AnwCOAHsAYwBLADsAMgArACgAKAAmACEAGgATAA4ACwAJAAUA///7//v//P///wQABwAGAAUAUABPAEsAQQA1AC0AKgAmACQAIwAhAB8AIgAoADAANwBCAFUAYgBsAHcAfgB9AHYAcABqAGIAWABOAEYAQAA5ADAAKwAnACEAGwAbAB0AHAAaABoAGwAbABgAEwAPAAwACQAHAAMA///9//7///////7//P/7//v/+//7//v/+//7//3/AgAHAAoADAAPABIAEwASABIAEgASABIAFAAWABgAGgAaABkAFwATAA0ABgAAAAAAAAAAAAIAAwADAAMABQAJAAsADQAOAA8AEAAQAA8ADgANAAwACgAHAAMA///8//v/+//7//v/+//7//v/+//7//v/AAAKABYAJAA1AEYAVQBlAHMAgACLAJgApQCzAMIA0ADZAOMA7ADtAOgA4gDWAMMArwCgAJcAlgCYAJQAkACSAJQAkQCOAIkAggB5AG8AYwBXAFMAUABKAEYARgBFAEYASgBOAE0ATQBQAFMAWABeAF8AYQBjAGAAVgBMAEkASwBQAFUAWABZAFYAVABVAFcAVgBSAE0ASgBMAE8AUgBTAFIAUgBRAE0ASgBHAEUARQBHAEcARwBGAEUARgBJAEsASwBJAEYASABPAFgAXgBjAGwAdAB7AIQAjQCVAJwAnwCgAKIApgCpAKsArwC2ALoAtwCsAJ8AkQB+AGgAVABDADcAMAAsACsAKAAhABoAEwAOAAoABgACAP3/+//8//3/AAADAAYABgAEAGAAYABcAE8APwA1ADEALQArACoAJwAlACYAKQAuADYARABYAGcAcQB+AIsAjgCJAIIAeABtAGIAVwBNAEUAPAAyACsAJwAhABsAGQAcABsAGAAWABcAGAAWABEADQAKAAcAAwAAAP3//f/9//7/AAAAAP7/+//7//v/+//7//v/+//9/wIABwAKAAsADQAOAA0ACgAJAAkACQAJAAsADQARABQAFgAWABUAEQAMAAUA//8AAP//AQADAAUABQAFAAcACwAPABEAEwATABEAEAAPAA4ADgANAAsACAAFAP//+//7//v/+//7//v/+//7//v/+//7/wMADAAWACMAMwBEAFgAbgCBAI4AmQCmALUAwQDLANMA3QDpAPEA8QDsAOUA2gDMALwArACfAJoAmgCYAJQAlACTAI4AigCEAHwAdgBtAF8AUABMAEwASgBJAEwATQBNAE8AUQBTAFUAWgBgAGYAawBqAGoAbABoAFwATwBIAEsAUgBZAFsAWgBXAFQAVQBYAFoAWABUAFIAVABXAFcAUwBPAE0ASwBIAEYARQBDAEEAQQBBAEAAPQA8AD0AQABEAEUAQwBAAEAARgBSAF0AZwBzAH4AhACJAIwAjQCPAJIAlgCeAKUApwCmAKsAsgC2ALMAqwChAJIAgABuAF0ATAA/ADcAMgAvACkAIAAaABQADgAIAAQAAQD7//v//f/+////AgAEAAQAAwBwAG0AZgBYAEcAPgA5ADUAMwAxAC4AKwAqACwAMAA6AEsAYABtAHQAfwCOAJUAlgCRAIcAegBvAGMAVgBKAD8ANQAtACgAIQAaABkAHQAeABoAFgAVABYAFAAQAAsABwAEAAEA/f/8//z//P/+/wAAAQD///v/+//7//v/+//7//v//v8BAAUACAAIAAoADAALAAkABwAFAAIAAgAEAAcACwAQABMAEwARAA4ACQADAP3///8AAAEABAAGAAYABwAJAAwADwASABQAFAARAA4ADQANAA0ADAAKAAgABAAAAPv/+//7//v/+//7//v/+//7//v//P8HABAAGQAkADMARgBdAHUAiQCYAKQAsQDAAMwA0QDXAOIA7QDyAPIA7gDoAOAA1QDIALkApgCZAJUAkwCNAIoAiACFAIMAfgB3AHEAawBfAE8ASQBLAEsATABRAFMAUwBSAFIAVgBcAGQAbgB1AHoAeQB2AHQAbgBiAFMASQBKAFEAWQBdAFwAWQBVAFQAWABdAF4AXABYAFcAVwBUAE4ASgBJAEcAQwBBAEAAPgA7ADoAOgA4ADcANwA4ADsAPgA+ADwAPAA9AEIATgBeAGkAdQCBAIgAiwCJAIYAhgCGAIsAlQCfAKAAoACkAKsAsACwAKsAoACSAIEAcgBmAFgATABDADwANAApACAAGwAVAA4ACAADAP//+//8//3//f/+/wAAAgACAAEAfQB3AG4AYABQAEYAQAA6ADcANgA2ADUAMwAyADYAQQBTAGYAcwB6AIIAjQCXAJ0AnACVAIkAfgByAGIAUgBHAD0ANAArACQAHAAcACEAIwAfABkAFQATABEADQAJAAUAAgD///3//P/7//z//v8AAAAA/v/7//v/+//7//v/+//9/wAAAgAEAAUABwAJAAsACgAIAAYABQACAP3///8DAAcADAAPABAADgALAAYAAAD8////AAACAAQABQAGAAgACgAMAA8AEgATABIADwANAAwACwALAAoACAAGAAMA///7//v/+//7//v/+//7//v/+//7/wEADQAWAB8AKgA4AEwAYgB3AIkAmgCpALYAwwDOANIA2ADkAO4A8gDxAOwA5QDeANYAzAC+AKkAlgCOAIsAhAB8AHgAdwB4AHgAdABuAGkAYABSAEwATgBQAFEAVQBWAFQAUgBUAFoAYgBtAHgAgACFAIIAfgB5AHEAZQBWAEwASgBQAFcAXABdAFsAWABWAFoAYABiAGEAXQBYAFQATgBHAEMAQwBBADwAOQA3ADQAMwAzADIAMgAzADUANQA1ADUANQA0ADYAOgA/AEwAXgBrAHMAfQCFAIcAhQCDAIMAgACCAIwAlgCbAJ4AoQCmAKwArQCmAJwAkACCAHYAbABjAFoATwBFADoALgAkAB4AGQASAAoAAwD9//v//P/8//v/+//+/////////4IAfwB1AGYAVwBMAEQAPAA5ADsAPgA+ADwAOgA9AEgAWwBuAHwAhQCKAI4AlQCeAKQAoACWAIwAgABwAF4AUwBJAD0AMwApACMAIwAlACUAIAAaABUAEQANAAoABgADAAAA/f/8//z//P/8//7/AAAAAP7//f/8//z//f/9//3///8CAAMAAwAEAAYACQAKAAoABwAFAAQAAgD///3///8DAAkADAAOAA0ACQAFAAAA/f/+/wAAAQADAAUABgAHAAoADAAOABAAEQAQAA0ACwALAAoACgAIAAYABAABAP3/+//7//v/+//7//v/+//7//v//P8HABQAHwAqADYAQwBSAGMAdACGAJgAqACzALwAxADKANEA3QDlAOgA5wDjANsA0wDNAMYAuACkAJEAhQCAAHkAcQBrAGkAaQBpAGcAZABgAFoAUgBPAFIAVgBWAFYAVQBRAFAAVQBdAGcAcgB+AIUAiACFAIAAeQBuAGIAVwBQAE4AUgBYAFwAXQBcAFkAVwBaAGAAYwBiAFwAUwBNAEgAQgA8ADkANgAxAC8ALQArACsAKwArACwALgAxADIAMQAwADAAMQAzADcAPQBIAFkAZgBtAHcAfgCAAH4AfQB+AHwAfACEAJAAmgCgAKMApwCrAKgAoQCaAJMAiQB+AHQAbQBlAFkATwBEADYAKgAiABwAFgANAAQA/v/7//v/+//7//v//P/9//3///+BAIAAdwBoAFkATgBGAEEAPgA/AEIARQBDAEAAQgBPAGYAegCJAJQAlQCUAJcAoACnAKcAoQCZAI4AfQBrAF4AVQBKAD0AMQAqACkAKAAkAB8AGQATAA8ACwAHAAQAAQD9//z//f/+//7//v///wEAAQD//////v/+///////+////AwAEAAIAAwAGAAgACAAIAAYABAADAAIAAQD///3/AAAFAAoADAALAAkABgACAP7///8AAAEAAwAFAAYABwAIAAoACwANAA4ADQALAAoACgAJAAgABwAFAAIA///8//z//P/8//z//P/8//z//P/8/wQADwAbACcAMwBAAEwAVwBjAHAAgACQAJ4ApwCtALEAuADCAMwA0gDVANcA1QDMAMIAugCyAKUAlwCJAH8AdgBtAGQAXgBbAFcAUgBQAFAAUABOAEwATQBRAFUAVABSAFAATwBQAFcAYQBsAHcAfwCDAIMAgQB7AHIAZgBcAFcAUwBRAFQAWQBdAF0AXABaAFcAWABcAF8AXgBWAEwARgBCAD0ANgAwACsAJwAmACQAIwAjACMAJAAmACgAKgAuADIAMwAyADIANAA4AD0ARwBVAGAAZwBvAHQAdQByAHEAcgB0AHcAfwCKAJUAnwClAKkAqQCkAKEAoACaAJEAiAB/AHcAbgBiAFgATQA+ADAAJQAdABcADwAHAP//+//7//v/+//7//v/+//8//7/gAB8AHMAZgBYAE0ASABFAEQARABHAEsASwBJAEsAWgBzAIgAmAChAKAAnQCeAKQAqgCrAKcAogCYAIgAdgBqAF8AVABGADgALwArACcAIgAcABYAEQAOAAoABgADAAAA/f/8//7/AAAAAAAAAAABAAIAAQAAAP////8AAAAA/////wIAAwACAAMABQAGAAUABQAFAAQAAwACAAEA///9////AwAHAAkACQAIAAYAAwAAAP//AAABAAMABQAGAAYABgAGAAYACAAKAAoACAAIAAgACAAHAAUAAgD///3//P/8//z//P/8//z//P/8//z/AwAMABcAIgAtADkARQBPAFgAYQBrAHYAgwCNAJQAmACaAKEArAC2ALwAwADDAMMAuwCuAKIAmQCPAIYAfgB3AG0AYABVAFEATgBJAEEAPAA9AEAAQABBAEQASQBOAE4ASwBJAEoATgBXAGEAbAB1AHkAeQB2AHQAbgBnAF4AVwBUAFEATgBQAFUAWABYAFgAWABXAFcAVwBYAFUATgBFAD8AOwA2AC8AKAAjACAAHwAeAB0AHAAcAB0AIAAiACQAKgAxADUANAAyADQAOABAAEoAVABcAF8AYwBmAGUAYgBgAGEAZgBvAHgAgQCKAJYAoQCmAKUAowClAKYAoQCZAJEAiQCAAHYAaQBeAFIARQA4ACsAIQAZABIACgACAPv/+//7//v/+//7//v/+//9/30AdgBuAGMAVgBMAEgARgBGAEcATABRAFQAVQBaAGoAfwCUAKYArwCsAKcApwCqAK0ArQCsAKgAngCOAH4AcABkAFcASAA6ADAAKQAkAB8AGQAUABAADQAJAAYAAwAAAP7//v8AAAEAAQABAAEAAQACAAIAAQAAAP//AQABAAEAAAABAAEAAQACAAMAAwADAAMAAwACAAEAAAAAAP///v///wIABQAHAAcABgAFAAMAAQD/////AQACAAMABAAEAAQAAwADAAQABgAGAAYABgAHAAcABQADAAAA/v/9//z//P/8//z//P/8//z///8EAAoAEgAcACcAMgA9AEcATgBUAFsAYwBqAHAAdgB7AH8AgwCJAJIAmwCiAKcAqQCqAKQAmACNAIUAfQB2AHAAagBhAFQASgBGAEMAPQA2ADAAMAAxADQANgA5AD4AQgBEAEMAQABBAEYATwBYAGEAaABpAGgAZQBiAF8AWgBUAE8ATABIAEQARQBJAEsATABOAFAAUQBRAFAATgBIAEEAOwA1ADAAKwAlACAAHQAaABoAGgAZABkAGQAaABwAHQAgACUALQAyADMAMwA2ADwAQwBKAE4AUQBSAFUAVwBVAFAATgBPAFYAYgBtAHcAgQCPAJwAowCjAKMApgCmAKEAnACWAI0AhAB6AG8AYgBWAEwAQQA0ACkAHwAXAA8ABgD+//v/+//7//v/+//7//v//P94AHEAawBiAFUATABHAEQARABHAE0AUwBYAFwAZgB4AIsAnwCxALwAugCzAK4ArQCuAK8ArwCqAJ4AjgB+AHAAYwBWAEcAOQAuACcAIgAcABcAEwAPAAwACQAHAAQAAQD//wAAAQACAAIAAQABAAEAAQACAAEAAQABAAMABQAGAAUABAADAAMAAgABAAIAAQABAAEAAAD/////////////AQACAAQABAAEAAQAAwADAAEA/////wAAAAABAAIAAgADAAMAAgACAAMAAwADAAQABQAFAAMAAQAAAP/////+//7//v////////8CAAUACwAQABYAHQAmADEAPABEAEgASwBRAFcAWwBdAF4AYQBlAGoAcAB4AIAAhgCJAIoAigCIAIEAegB0AG4AZwBfAFgAUQBIAEEAPQA3ADEAKgAlACMAJQAoACsALwAzADcAOQA5ADgANwA7AEEASABQAFYAWABWAFMAUABPAE0ARwBCAD4AOgA3ADcAOQA7AD0APwBCAEMARABDAEAAOQAyACwAJwAjACAAHAAYABcAFwAXABcAGAAYABgAGQAZABoAHAAjACoALwAyADQAOQA+AEMARQBFAEQARgBJAEoARwBBAD4APwBFAFEAXgBsAHoAiQCXAKAAowCkAKYApgChAJwAlgCOAIQAfABzAGYAWgBRAEcAPAAwACUAHAAUAAwAAwD7//v/+//7//v/+//7//v/cgBsAGYAXQBSAEsARQBBAEEARQBNAFQAWQBgAG0AgQCVAKcAuADDAMIAuQCwAK0AsACyAK8ApwCcAIwAewBtAGAAUwBGADgALAAkAB8AGgAVABIADgALAAgABgAEAAIAAQABAAIAAgACAAIAAQABAAEAAQABAAIABAAGAAcACAAHAAYABQAFAAUABAADAAEAAAAAAP/////+//7/AAABAAIAAwAEAAMAAgACAAIAAgACAAAA////////AAABAAEAAgACAAEAAQABAAEAAQACAAMAAwACAAAAAAD/////AAAAAAAAAQACAAQABgAKAA8AFAAZAB0AIwArADQAOgA8AD4AQwBIAEoASgBKAEsATgBSAFgAXgBjAGcAagBrAGsAawBoAGQAYQBcAFUASwBEAD4AOAA0ADAAKwAlACEAHAAaABwAHgAhACUAKQArAC4AMAAvAC8AMQA0ADgAPgBFAEcARQBBAD8APgA8ADcAMQAtACsAKgAqACsALAAuADAAMQAxADEAMQAvACkAIwAeABsAGQAXABUAEwAUABQAFQAWABYAFgAWABYAFwAXABkAHgAlACsALwAyADUAOAA7ADwAPAA7AD0APwA+ADoANAAxADIANwBAAE4AXQBtAIAAkgCfAKUAqACpAKgApQCfAJUAiwCBAH0AdwBtAGEAVwBOAEIANQAqACIAGgASAAkAAQD7//v/+//7//v/+//7/2oAZQBfAFYATwBJAEIAPwBAAEUASwBSAFoAZgB4AI0AoACvALwAxADDALwAsgCuAK8AsQCuAKcAnACLAHkAaQBcAE8AQgA1ACoAIgAcABcAEwAPAAwACQAHAAUAAwACAAIAAgABAAEAAQABAAEAAQABAAEAAQADAAUABgAHAAcABwAHAAcABwAGAAYABQADAAIAAQABAAEAAAAAAAEAAgADAAQABAAEAAMAAgACAAIAAgABAP////8AAAAAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAAA/////wAAAQACAAMABAAGAAgACwAPABQAGQAcACAAJAAqAC4ALgAwADQANwA4ADkAOgA6ADwAPgBBAEYASQBLAE0ATgBPAE8ATgBNAEsARwA/ADcAMAArACcAJAAjACAAHQAaABcAFQAWABcAGQAdACAAIQAjACUAJgAnACgAKQAqAC4AMgA0ADIALwAtACwAKwAnACEAHQAdAB4AHgAeAB4AHwAgACAAIAAgACAAHgAbABcAFAASABIAEQAQABAAEQASABMAFAAUABQAEwATABMAFAAUABgAHQAjACcAKQAqACwALgAwADMAMgAyADMAMQAuACkAJQAmACoAMgA/AE4AXwB1AIwAnQCoAKwAqwCpAKcAnwCSAIUAfQB7AHoAcwBpAGAAVgBKADwAMQApACIAGgARAAkAAgD8//v/+//7//v/+/9fAFwAVwBQAEoARQBBAD8AQABDAEcATwBbAG0AhACZAKkAswC7AMIAwgC/ALcAsACvALAAsACrAJ8AjAB3AGYAWABJADoALgAlAB0AFwASAA8ADAAJAAcABQADAAIAAgACAAEAAQABAAEAAQABAAEAAQABAAEAAwAFAAYABwAHAAcACAAHAAcABwAGAAYABQAEAAMAAwADAAIAAgACAAMABAAEAAUABAADAAIAAgACAAIAAQAAAAAAAAAAAAAAAQAAAAAAAAABAAEAAQAAAAAAAAAAAAAAAAAAAP////8AAAEAAwAEAAUABgAIAAoADQARABYAGQAbAB0AHwAiACIAJAAmACgAKQAqACoAKwArACwALQAwADIAMwA0ADUANQA1ADQANQA1ADIALAAlACAAHAAZABgAFwAWABUAEwARABAAEAARABMAFgAZABoAGgAbABwAHAAdAB4AHgAgACIAIgAhAB8AHQAdABwAGAAUABIAEgATABQAEwATABMAEwAUABQAFAATABIAEAAOAA0ADAAMAAsACwAMAA0ADwARABEAEgARABAAEAAQABAAEAASABUAGQAcAB4AHgAeACAAIwAlACQAJAAkACMAIQAdABsAHAAgACgANABDAFUAawCDAJgApwCsAKsAqgCnAJoAigB+AHcAdgB3AHQAbgBmAFwAUABEADoAMQApACEAGAAQAAkABAD///v/+//7//v/UQBQAEwARQBAAD0APAA8AD4AQABFAE8AXABxAIgAnACoAK8AtwC9AL8AvQC3ALIAtAC3ALYAsQCkAI4AdwBjAFIAQQAyACYAHQAWABEADQAKAAgABgAEAAMAAgABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAMABAAFAAUABgAGAAcABwAHAAYABgAGAAUABAAEAAMAAwADAAMAAwADAAQABAAEAAQAAwACAAIAAgACAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAIAAwAEAAUABgAIAAoADQAQABIAEwAUABUAFwAXABgAGQAaABsAHAAcABwAHQAcABwAHAAdAB8AIQAhACEAIAAfACAAIQAfABsAFwATABEADwAOAA4ADgAOAA0ADAAMAAwADAANAA8AEQASABIAEgASABIAEgATABMAFAAUABQAEwARABEAEQAQAA4ACwAKAAsACwAMAAsACwALAAsACwALAAsACgAKAAgABwAHAAcABwAHAAgACQAKAAsADQAOAA4ADgANAA0ADAALAAsADAANAA8AEQASABMAEwAUABUAFgAVABUAFgAWABUAEwASABQAGQAhACwAPABNAGIAeACLAJsApACnAKgAogCRAH8AdwByAHAAcQBzAHEAawBhAFYATQBEADgALgAmAB4AFgAPAAwABwABAPv/+//7/0IAQgA/ADsANgA0ADYANwA6ADwAQgBMAFsAbwCEAJUAnwCnAK8AtwC6ALcAsgCyALcAuwC7ALUApgCOAHMAWwBIADkALAAgABYADwALAAgABgAEAAMAAgABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQACAAMAAwAEAAQABAAFAAUABQAEAAQABAAEAAMAAwADAAMAAwACAAIAAwADAAMAAwACAAIAAgACAAIAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAIAAgADAAQABQAHAAgACgAKAAsACwAMAA0ADgAOAA4ADwAPABAAEAAQABAAEAAPAA8ADwAQABEAEgARABAAEAAQABAADwANAAsACgAJAAgACAAIAAcABwAHAAcABwAHAAcACAAJAAoACwALAAoACgAKAAoACgAKAAoACgAJAAkACQAJAAgACAAHAAYABgAGAAYABgAGAAYABQAFAAUABQAFAAUABAAEAAMAAwAEAAQABAAEAAUABgAHAAkACgAKAAkACQAIAAcABwAGAAcABwAIAAkACgAKAAoACwALAAsACgALAAsADAAMAAsACwAOABMAGwAmADUARQBYAGoAewCLAJcAnwCgAJkAhwB5AHQAcwBxAHEAdAB1AHIAaABeAFcATgBAADIAKwAkABwAFgATAA8ACQADAP7/+/82ADYANAAyAC8ALwAxADIANAA3ADwARgBVAGkAfACMAJcAnwCpALIAtgCyAKsArACzALcAuwC2AKQAiABsAFMAQAAzACYAGwARAAoABgAEAAIAAgABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAQABAAIAAgACAAIAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQACAAIAAwAEAAQABAAEAAQABAAFAAUABgAGAAYABgAGAAYABgAHAAYABgAGAAYABgAHAAcABgAGAAUABQAFAAQABAADAAMAAwAEAAMAAwADAAMAAwADAAQAAwADAAMABAAEAAUABQAFAAQABAAEAAQABAAEAAQABAAEAAMAAwADAAMAAwADAAMAAwADAAMAAwACAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgACAAMAAwAFAAUABQAFAAUABAADAAMAAgACAAIAAgADAAMAAwAEAAMAAwADAAMABAAEAAQABQAFAAYACQAPABcAIgAvAD0ATgBeAG8AgACMAJQAlACNAIEAeQB3AHgAdwB3AHgAewB4AHAAaABiAFgARwA4ADEALAAjABwAGQAWABAACgAFAAAALwAvAC0ALAArACsALAAsAC0AMAA1AD4ATABfAHUAhgCRAJkApACvALIArQCoAKgArACxALgAtQCgAIIAZQBMADoALAAgABYADQAHAAMAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////wAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAP///////////////////////////////////////wAAAQABAAIAAQABAAEAAAAAAP//////////////////////////////////AAAAAAEAAQACAAYADAAVAB8AKgA2AEYAVwBoAHcAgQCFAIUAggB9AHoAfAB+AH8AgACCAIIAfAB1AHAAawBgAE8AQAA5ADQAKgAgABwAGAAVABAACwAHACoAKgAoACgAKAApACkAKAAqACwAMQA5AEYAWABvAIIAjQCUAJ4AqACsAKoAqACoAKgArQC2ALMAnQB+AF8ARQA0ACYAGgASAAsABQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAAAAAAAAAAAAAAAP/////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAAAQAFAAsAEwAcACYAMQA/AE8AXQBpAHEAdAB0AHUAdwB4AH0AgACDAIgAjACJAIAAeABzAG4AZABWAEgAQAA6AC8AJAAcABkAFwATABAADgAlACQAJAAkACUAJwAoACgAKgAsADEAOABDAFQAagB+AIkAjwCWAJ4AogCkAKUApACiAKgAsACrAJUAdwBYAD4ALQAgABYADwAJAAQAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////7//v/+//7//v/+//7//v/+////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAAAAAEABQALABIAGgAiACwAOABEAE4AVgBdAGEAYQBmAGsAbwB4AH8AhACMAJIAkACGAHwAdQBwAGgAXABOAEUAPwA2ACoAHwAaABgAFAAUABMAIgAgACAAIQAiACUAJwAnACoALgAzADoAQwBSAGYAeACCAIgAjQCTAJYAmgCeAJ4AnACgAKQAnACFAGkATQA2ACYAGwATAAwABwAEAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////+//7//v/+//7//v/+//7//v/+//////8AAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAAAAAAAAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAAAAABAAUACgAQABgAHwAoADEAOQBAAEUASgBOAFAAVQBcAGMAcAB7AIEAiACPAI8AiACAAHgAcQBrAGAAUgBHAEMAPQAyACYAIAAbABcAFwAXAB8AHQAeAB8AIAAjACUAJgAoAC0ANQA9AEYAUwBjAG8AdwB/AIYAiwCMAJEAlQCWAJQAlACSAIcAcQBYAEEALgAiABgAEAAKAAYAAwABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7///////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAAD///////////////8AAAAAAAAAAAAAAAAAAP/////+//7//v///wAAAAAAAAAAAAAAAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAAAQAFAAoAEAAWABwAIgAqADEANgA6AD0APgBBAEcATgBXAGYAcQB2AHsAgQCEAIMAfwB6AHQAbwBlAFYATABHAEIAOQAwACoAIQAdABwAGgAdABwAHQAdAB0AIAAjACYAKAAtADYAQABJAFQAXQBkAGsAcwB7AIAAgQCEAIYAhACBAH8AfABxAF8ASgA2ACYAHAAUAA0ACAAFAAIAAQAAAAAAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//////////////wAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+/wAAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAAAAAAAAEABQALABAAFAAXABwAIgAoACwALwAxADIANQA6AEEATABaAGUAagBuAHQAeAB8AHsAeQB4AHcAbwBhAFgAUwBMAEIAPAA1ACsAIwAhAB0AHAAcAB0AHQAdACAAJAAoACoALwA3AEEASQBPAFQAWQBeAGMAagBuAG4AbQBsAGgAZQBjAGAAWABLADsALAAgABcAEAAKAAcABAACAAEAAAAAAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAD+//7//v/+//7//v/+//7//v/+//7//v/+//7///////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//////wAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///////7//v/+//7//v///wAAAAAAAAAAAAABAAUACgAPABIAFAAWABsAHgAgACMAJQAoACwAMQA3AEEAUABaAGEAZwBsAHIAeAB6AHoAewB7AHgAbgBmAGEAWABOAEcAPwA0ACoAJQAfABsAHAAeAB8AIQAjACcAKgAtADEANwA+AEMARgBJAE0ATwBRAFQAVwBWAFMATgBJAEYARQBCADwANAAqACEAGQARAAsACAAFAAQAAgAAAAAAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAAAAAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAAAAAAAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAEAAgACAAAA/v8AAAAAAAAAAAAAAAAAAAAAAQAFAAoADgARABIAEwAVABUAFgAYABoAHgAiACcALQA3AEUAUABWAF0AZQBuAHUAeQB7AHsAewB7AHUAbQBmAF8AVgBNAEQAOwAxACgAHwAZABwAHwAjACYAJwAqAC0ALwAxADUAOAA6ADwAPQA/AD8APwBAAEAAPgA5ADIALAAqACkAJgAiAB4AGgAVABAACwAHAAUABAADAAEAAAAAAAAAAAAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/////////////////////////////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///8AAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//////8AAAAAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAAEAAUABQAEAAEAAAAAAAAAAAAAAAAAAAAAAAEABQAJAA4AEAARABEAEQAQAA4ADgAQABMAGAAdACUALgA5AEIASQBQAFwAaAByAHcAeQB6AHsAewB2AG0AZQBhAFwAUwBIAD0ANAApAB4AFwAbACAAJQApACoAKgAsAC0ALQAvADAAMQAyADIAMQAvAC4ALAAqACYAIAAaABUAEgARABAADQAMAAsACQAHAAUABAADAAMAAgABAAAAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAAAAAAAAAAAAAAAAAAAAABAAIAAQAAAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///8AAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AQAEAAIAAgAFAAYABQABAAAAAAAAAAAAAAAAAAAAAAABAAQACQANAA8AEAAPAA4ACwAIAAYABgAJAA4AFQAeACYALgA2AD4ASABVAGIAawBxAHUAeAB6AHsAdgBrAGIAYABeAFYASQA8ADMAKgAgABcAGgAfACQAKQAqACkAKQAoACgAKQApACkAKQAoACUAIgAfABwAFwARAAsABgACAAAA/v/+//7//v//////AAABAAEAAgACAAEAAQABAAAAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAAAAAAAAAAAAAAAAMABQAGAAUAAgD///3//P/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAAAAAEAAgADAAMAAgADAAIAAgABAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AwAGAAgACQAIAAgACAAGAAUAAQAAAAAAAAAAAAAAAAAAAAAAAQAEAAcACwANAA0ACwAJAAUAAQD///7///8EAAwAFQAfACcALwA4AEMATwBaAGQAawBtAHAAdAB2AHMAaABfAF4AXABUAEgAOgAxACkAIAAXABoAHQAiACUAJwAmACQAIwAjACQAIgAiACIAHwAbABcAEwAOAAcAAAD7//v/+//7//v//P/8//z//f/+////AAAAAAEAAQABAAEAAQAAAAAAAAAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///8AAAAAAAAAAAAAAQAFAAYAAgAGAAIA+f/1//P/9P/5//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAADAAYACAAHAAgACAAIAAcABwAFAAQAAQD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8BAAgACgALAAsACwALAAoACAAIAAMAAAAAAAAAAAAAAAAAAAAAAAEAAwAGAAkACwAKAAcABAABAAEA/////wAAAQACAAwAFwAhACoAMgA7AEQAUABcAGMAZQBpAHAAdQBzAGoAYwBgAFoAUwBJADwAMQAoAB8AFwAZABsAHQAfACAAHwAfAB8AHwAeABwAHAAbABgAFAAPAAkAAQD7//v/+//7//v/+//7//v/+//7//z//P/+////AAAAAAEAAgACAAEAAAAAAAAAAAAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAD///7//v/+//7//v/+//7///8AAAAAAAAAAAEABgDH/8j/yf8AAPb/7v/s/+z/8f/5//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAABQAIAAgACQAJAAoACgALAAoACQAIAAYABAABAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v////////8AAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7/AAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAABQAKAAwADQANAAwADAALAAoACwAIAAIAAAAAAAAAAAAAAAAAAAABAAMABQAHAAkABwAEAAEAAQAAAP//AAABAAIAAwADAA0AGAAiACsAMwA8AEcAUwBZAF0AZQBvAHcAdwByAG0AaABfAFUATABBADUAKgAfABQAFQAVABYAFwAXABcAGAAZABoAGAAWABUAFAASAA4ACAAAAPz/+//7//v/+//7//v/+//7//v/+//8//z//f///wAAAQADAAMAAwACAAEAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAAD///7//v/+//7//v/+//7///8AAAAAAAADAAcAzP/O/9L/1f/z/+v/6P/p/+3/8//+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAUABwAIAAgACQAKAAsACwALAAoACgAJAAgABgADAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAA///+//7//v/+//7//v/+//////////////8AAAAAAAABAAEAAwACAAQABAAEAAMABAAEAAQABAACAP///v/+//7//v/+//7//v/+//7//v///wAAAAAAAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wEAAwAEAAgACwAMAAwADQANAA0ADgANAAwADAAMAAwACQAHAAIAAQABAAAAAAAAAAAAAQACAAQABgAGAAQAAQABAAEAAAAAAAAAAgAEAAQABQAGAA4AGQAjACwANQBAAEkATQBTAF8AbQB2AHkAeQB1AG8AZQBaAFAARQA4ACsAHwARAA8ADwAQABAADwAPABAAEQASABIAEQAQAA4ACwAGAAEA/f/7//v/+//7//v/+//7//v/+//7//v//P/8//z///8AAAIABAAEAAQAAgABAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///8AAAAAAAD///7//v/+//7//v/+//7///8AAAAABQANAM//0//d/+D/7//r/+j/6P/p/+7/9f/4//n/+v/9//7//v/+//7//v/+//7//v/+//7///8DAAYABwAHAAcACQALAAwADAAMAAsACgAKAAkABwAGAAYAAwAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAAAAP///v/+//7//v///wIAAwAEAAUABgAFAAYABgAGAAcABwAIAAgACAAIAAkACAAIAAgACQAIAAgABgAEAAIAAAAAAAAA//////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAD///7/AAADAAcACQAMAA4AEAASABMAFAAUABEADwAOAA0ADQANAA0ADAAMAAoACAAGAAUAAwACAAAAAAAAAAEAAgAEAAQABAABAAIAAgACAAIAAgADAAQABQAFAAYABwAIAA8AGQAjACwANQA9AEIASABVAGQAcAB3AHkAeABzAGgAXABRAEYAOgAsAB4ADQAKAAkACQAIAAYABwAJAAkACQAKAAoACgAIAAQAAQD+//v/+//7//v/+//7//v/+//7//v/+//7//z//P/8////AQAEAAYABgAFAAMAAQAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAQABAAAAAAD///7//v/+//7//v/+//7///8AAAUADQDW/9//4v/i/+D/6v/p/+j/6f/r//H/8//1//j/+v/+//7//v/+//7//v/+//7//v/+//7/AgAEAAUABgAIAAoACwAMAAwADQANAAsACwALAAkACQAJAAcABQAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v///////////////v/+/wAABAAHAAgACQAKAAoACgALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwAKAAkACAAGAAMAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAUABwAHAAkADQAQABIAEwAVABYAFgAXABcAFwAWABMADwAOAA4ADwAOAAwADAAKAAkACQAJAAgABgADAAAAAAAAAAIAAwADAAIAAgACAAMAAwAEAAUABgAGAAYABwAIAAkACQAIAA4AGQAjAC0ANQA7AEAASgBZAGcAcQB1AHUAcQBoAFoATwBGADsALQAeAAgABQAEAAIAAAD+////AQABAAAAAgACAAIAAgABAP///P/7//v/+//7//v/+//7//v/+//7//v/+//8//z//P///wQABwAIAAgABgADAAEAAAD+//7//v/+//7//v///////v/+//7//v/+//7//v///wEAAQABAAEAAQABAAEAAgACAAIAAgACAAEAAQAAAP7//v/+//7//v/+//7//v///wIA3f/j/+P/4v/g/9//6P/n/+j/6f/s//H/8//3//n//P/+//7//v/+//7//v/+//7//v/+////BgAHAAgACQALAAwADQAPAA8ADwAOAA0ADAAMAAwACwAKAAgAAwD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v//////AAACAAcACgALAAwADAANAA0ADgAPAA8ADgAOAA0ADQANAA0ADQANAAwADAAMAAwADAALAAoACQAFAAEA/////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEABQAJAAsADAAOABIAFAAVABYAFwAXABgAGAAYABgAGAAXABUAEQAPAA8ADQANAAwACwAKAAsACwALAAoABgABAAAAAAABAAIAAgACAAIAAgADAAMABAAFAAcACAAIAAgACQAJAAkACAAHAA8AGQAkAC0ANQA8AEUAUQBfAGoAbwBvAGwAZQBZAE4ARQA7ACwAHgAEAAEA///+//3/+//7//v/+//7//z//f///wAAAAD9//v/+//7//v/+//7//v/+//7//v/+//7//v//P/9/wAABQAJAAsADAAKAAcABAABAAAA/v/+//7//v/+////AAAAAP///v/+//7//v/+////AwAFAAYABgAGAAUABQAFAAUABQAFAAUABAAEAAQAAwABAP///v/+//7//v/+//r/9P/z/+//5P/j/+D/4P/f/+b/5v/n/+j/6//w//P/9//4//z//v/+//7//v/+//7//v/+//7//v8AAAYACAAMAA0ADwAPABAAEQASABEAEQARABAAEAAPAA4ADQALAAcAAwD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAABAAIAAwADgAPABAAEAARABEAEQASABEAEQAQABAAEAAQAA8ADwAPAA4ADgANAA0ADQAMAAoABgABAP///v/+//7//v/+//7//v/+/////////////////////////wAAAQADAAcACwAMAA0ADwATABUAFgAWABcAFwAYABgAGQAZABoAGwAZABYAEgAPAA4ADQAMAAoACgALAAsADAAKAAYAAQAAAAAAAAAAAAEAAQABAAIAAgACAAIAAwAGAAcABwAIAAkACgAKAAkACAAGAA4AGAAiACwANwBBAEwAWABhAGYAZwBlAGAAWQBOAEQAOQAsAB8AAAD+/////v/9//v/+//7//v/+//7//v//f/+//7//f/7//v/+//7//v/+//7//v/+//7//v/+//8//7/BAAJAA4AEQASABAADAAIAAQAAAD///7//v/+//7//v8AAAAAAAAAAP///v/+//7//v8AAAYACQAJAAkACAAHAAcABgAGAAYABgAGAAYABgAGAAYABgAFAAQAAQD+//7//v/3/+//7v/w/+f/5//m/+P/4P/e/+b/5v/m/+r/7//y//f/+f/8//7//v/+//7//v/+//7//v/+//7///8CAAgACwAOAA8AEAASABMAEwAUABUAFQAVABQAEwARAA8ADAAJAAUAAQD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAAAgAEAAcACgAOABAAEQASABIAEgASABIAEgARABAAEAAQABAAEAAQAA8ADwAPAA8ADwAPAA4ADgAMAAgABAACAAIAAQAAAP/////+//7//v/+//7//v/+//////8AAAAAAQACAAIABAAIAAsADAAMAA4AEgAUABUAFQAVABYAGAAZABkAGgAcAB0AHAAaABYAEQAOAA0ADAALAAsACwAMAAsACQAFAAEAAAAAAAAAAAAAAAAAAQABAAEAAAAAAAAAAgAEAAYACAAJAAoACwAKAAkABgAEAA4AGAAiAC0AOABDAE0AVgBbAF0AWwBZAFQASwBAADYAKwAfAP3//f///////v/7//v/+//7//v/+//7//v/+//8//z/+//7//v/+//7//v/+//7//v/+//8//7/AQAJABAAFQAYABkAGAAUAA4ACAADAAAA/v/+//7//v/+//7/AAAAAAAAAAD//////v/+//7/AQAGAAkACQAIAAcABgAFAAUABQAGAAcABwAIAAkACgALAAsACwAKAAgABQABAPr/8f/s/+7/8f/q/+v/6v/n/+P/4f/o/+j/5//q/+7/7//y//n//v/+//7//v/+//7//v/+//7//v/+//7///8FAAkADAAOABAAEQATABQAFgAXABoAHAAbABkAFgASAA4ACwAHAAQAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7///8DAAYACAAKAA0AEAASABMAEwATABMAEgARABAADwAOAA4ADgAOAA4ADgAPABAAEAAQABEAEQARABAADwAMAAkABwAFAAQAAgABAAAA/v/+//7//v/+//7//v/+//7///8AAAEAAgADAAQABgAJAAoACwALAA0ADwAPABAAEQAUABcAGQAbABwAHQAeAB4AHAAYABMAEAAOAA0ACwALAAsADAAKAAcAAgAAAAAAAAAAAP////////////////7//f/+////AgAEAAcACAAKAAsACwAJAAcABQAFAA8AGAAhACsANgA/AEcATQBQAFAATgBKAEMAOgAxACgAHQD9//7///8AAP7/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/AAAHAA4AFQAcACAAIgAiAB8AGQARAAkABAAAAP7//v/+//7//v///wAAAAAAAAAAAAD///7//v/+/wEABgAJAAgABwAFAAQAAwADAAQABQAHAAkACwANAA4AEAARABEAEAAOAAoAAgDz/+7/6v/s//H/7P/t/+3/6v/l/+T/6P/p/+j/6f/t/+3/8P/2//3//v/+//7//v8AAAAAAAAAAAAA/v8BAAIAAgAEAAcACgAOABIAFQAXABoAHQAfACAAIAAeABoAFQARAAwACAAFAAEA/v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAABQAJAAwADgAQABMAFQAWABUAFAATABAADgAMAAoACgAKAAoACgAKAAwADQAPABEAEwAVABYAFgAVABMAEQAOAAoACAAGAAQAAgAAAP7//v/+//7//v/+//7//v/+////AQACAAIAAwAEAAUABgAIAAgABwAGAAYACAAKAA0AEgAXABoAHAAdAB8AIAAfAB0AGgAUABEADwANAAwADAAMAAsACQAFAAEAAAAAAAAAAAD////////+//7//f/9//z//P/9/wAAAwAFAAYACAAJAAoACQAHAAUABQAHAA8AFgAfACkAMgA6AEAARABFAEIAPgA5ADMALAAkABsA/v///wEAAAD+//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v//f8DAAkAEQAaACEAJgApACsAKQAkABwAEwAKAAQAAAD+//7//v/+//7/AAAAAAAAAAAAAAAA//////7//v8BAAYABwAGAAUAAwACAAEAAQADAAUACQAMAA4AEQAUABUAFgAWABQAEgAOAP7/8f/r/+n/6v/v//H/7f/v/+3/6f/l/+T/6f/p/+j/7P/t//D/9v/8//7//v/+/wAAAgAEAAQAAwADAAEAAQADAAQABgAJAAwAEAAUABgAHAAeACEAIgAiACEAIAAcABgAEwAOAAkABQABAP7//v/+//7//v/+//7//v/+//7//v/+//7//v8BAAYACgANABAAFAAXABcAGAAXABUAEgAQAAwACgAKAAoACgAKAAoACgAKAA0AEQAUABcAGQAbABwAGwAZABcAEwANAAkABwAHAAQAAgAAAP/////+//7//////wAAAQACAAMABAAEAAYABgAGAAcABwAHAAcABgAGAAcACQAMABEAFgAZABwAHgAgACEAIAAdABkAFAARAA8ADgAMAAwADAALAAkABQABAAAAAAAAAAAA/////////v/+//7//f/8//z//P/+/wEAAwAFAAYABwAJAAgABwAGAAYABgAGAA4AFgAfACkAMAA1ADoAOwA3ADQAMQAtACgAIAAZAAAAAQABAAAA/v/8//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v//f8BAAYACwASABsAJAArADAAMgAyAC8AKAAeABQACwAFAAAA/v/+//7//v/+/wAAAAAAAAAA///////////+////AQAGAAcABQADAAEAAAAAAAEAAwAGAAoADwASABYAGQAbABsAGAAUABEADAD5//D/6v/o/+n/7P/v/+//8P/v/+3/6P/k/+r/6f/p/+v/7f/w//f/+//+//7///8CAAQABgAGAAcABgAFAAUAAwAFAAgACgAOABIAFQAaAB0AIAAiACMAIwAiACAAHQAYABMAEAAKAAYAAQD+//7//v/+//7//v/+//7//v/+//7//v/+//7/AQAGAAwAEAATABYAGAAZABkAFwAVABIADwALAAoACgAKAAoACgAKAAoACgAOABIAFgAaAB0AHwAgACAAHwAdABkAEwAOAAsACgAIAAYABAAEAAMAAgACAAIAAgADAAQABQAGAAcACAAJAAkACQAIAAgACAAIAAgACAAIAAoACwAPABMAFwAbAB8AIQAiACAAHQAYABMAEAAOAA0ADAAMAAwACwAJAAUAAQAAAAAAAAAAAP////////7//v/+//7//f/9//3//v8AAAMABAAFAAcABwAHAAYABgAHAAcABgAHAA8AGAAhACgALAAwADAALgAsACsAKQAlAB8AGAACAAIAAAD+//3/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v//P///wQACQAOABQAHAAkAC0ANQA5ADoAOAAyACkAHwAVAAwABQAAAP7//v/+//7//v8AAAAAAAD///7//v/+//7///8AAAIABgAHAAUAAgAAAP//AAABAAMABwANABEAFgAaAB4AIQAfABkAFgAUAAcA9//v/+r/6f/p/+v/7v/v//D/8P/u/+r/5f/j/+n/6f/q/+7/8v/4//z//v/+/wEAAgAFAAYACAAJAAgACAAGAAgACQAKAA0AEAATABcAHAAfACEAIwAjACMAIgAfABsAFgATAA8ACwAGAAEA/v/+//7//v/+//7//v/+//7//v/+//7//v/+/wEACAAOABEAEwAWABcAGQAZABcAFQARAA0ACgAKAAoACgAKAAoACgAKAAwAEAAUABkAHAAgACMAJAAjACIAIQAdABYAEQANAAsACQAIAAYABQADAAIAAgACAAIAAgAEAAUABgAHAAgACgALAAsACQAIAAkACgAKAAoACgAKAAwADgASABUAGgAfACIAIgAfABsAFgATABAADgAMAAsACwALAAsACQAFAAEAAAAAAAAAAAD////////+//7//v/9//3//v/+//7/AAADAAUABgAHAAcABwAGAAYABwAIAAcABgAJABEAGQAfACQAJgAnACUAJgAnACYAIwAfABgABAADAAEA/v/9//z/+//7//v/+//7//v/+//7//v/+//7//v/+//+/wEABQALABEAFgAcACUALgA1ADwAQABAADwANAAqAB4AFQANAAUAAAD+//7//v/+//7/AAAAAP///v/+//7//v/+////AAADAAcABwAFAAMAAQABAAEAAwAGAAoADwAUABgAHAAgACMAHwAaABcAFgAGAPf/7//m/+P/5P/r/+7/8v/x//D/7v/r/+b/5P/p/+n/6//w//b/+f/+//7///8BAAMABQAHAAkACgALAAsACQALAA0ADQAQABMAFgAZAB0AHwAhACMAIwAiACAAHQAXABMAEAANAAoABgACAP7//v/+//7//v/+//7//v/+//7//v/+//7///8DAAoADwASABMAFQAXABgAFwAWABMAEAAMAAoACgAKAAoACgAKAAoACgANABEAFgAaAB4AIgAkACQAJAAjACEAHgAZABQADgAMAAoACAAGAAUAAwACAAIAAgACAAIAAgAEAAUABwAHAAoADAAMAAoACAAKAAsACwALAAwADAANAA8AEgAWABsAIAAiACEAHQAZABUAEgAQAA4ADAALAAoACgAKAAcAAwAAAAAAAAAAAAAA/////////v/+//7//v/+//7//////wEAAwAFAAcABwAGAAYABgAHAAgACQAIAAcABwALABIAGAAdAB4AHgAdAB8AIgAkACMAIAAZAAQABAACAAAAAAD///z/+//7//v/+//7//v/+//7//z///8AAAAAAwAGAAoAEAAXAB4AJAAtADYAOwBAAEQAQwA9ADYAKwAfABUADQAGAAAA/v/+//7//v///wAAAAD///7//v/+//7//v/+/wAAAwAHAAgABwAFAAQABAAEAAYACgANABEAFgAaAB4AIgAkAB4AGgAXABUABwD4/+z/4//g/+H/6P/t//H/8P/w/+7/6v/n/+b/6f/p/+z/8v/5//7//v/+////AgAFAAYACgALAAwADQAMAA4AEAARABIAFAAWABkAHAAeAB8AIQAiACIAIQAeABkAFAARAA4ADAAKAAYAAwAAAP7//v/+//7//v/+//7//v/+//7//v/+/wEABQALAA8AEQASABMAFQAVABUAEwARAA4ACwAKAAoACgAKAAoACgAKAAsADwATABgAHAAgACMAJAAkACQAIwAhAB4AGgAVABAADgALAAgABgAEAAMAAgACAAIAAgACAAIAAwAFAAYABwAIAAoACgAIAAgACQALAAwADQAOAA8ADwASABUAGAAdACAAIQAfABsAFwAUABEAEAAOAAwACwAKAAoACAAFAAEAAAAAAAAAAAAAAP////////////8AAP////8AAAIAAwAEAAUABwAHAAcABQAFAAYACAAKAAkACAAIAAcACAANABEAFAAVABYAFwAbACAAIwAkACAAGgAEAAQAAwACAAEAAAD+//v/+//7//v/+//7//v/+/8AAAUABgAGAAgADAAPABQAGwAjACoAMgA8AEEARABGAEUAPwA3AC0AIQAWAA4ABgAAAP7//v/+//7///8AAP///v/+//7//v/+//7//v8AAAMABwAIAAgABwAHAAcACAAJAAwAEAAUABcAGwAfACIAJAAeABoAFgAUAA0A+//q/+L/4P/h/+b/7P/t/+3/7f/r/+j/5//n/+n/6f/t//T/+v/+//7//v/+/wEABAAGAAoADQAPAA8AEAARABQAFQAXABcAGgAbAB4AHwAgACEAIQAgAB8AGgAVABIAEQANAAsACQAGAAMAAQD+//7//v/+//7//v/+//7//v/+//7//v8AAAUACgANAA4ADwAPABEAEQARABEADwANAAoACgAKAAoACgAKAAoACwAOABIAFgAZAB0AHwAjACQAJAAjACIAHwAcABgAFQASAA4ACwAIAAUABAADAAIAAgACAAIAAgACAAMABAAGAAYABgAHAAYABQAHAAgACgAMAA0ADwARABIAFQAYABsAHwAhACEAHQAZABUAEwARAA8ADgAMAAsACgAKAAcAAwAAAAAAAAAAAAAAAAD///////8AAAEAAQABAAEAAgAFAAgACAAJAAkACQAIAAYABQAGAAkACwAKAAkACAAHAAYABwAJAAsADAAOABIAGAAfACMAIwAeABkAAwAFAAUAAwABAAAA///9//v/+//7//v/+//7//7/BAAKAAwACwANABAAEwAYACAAKAAwADkAQwBJAEsATABKAEMAOQAvACIAFwAOAAYAAAD+//7//v/+////AAD///7//v/+//7//v/+//7///8DAAcACQAJAAkACQAKAAwADQAPABMAFgAZABwAHgAhACIAHQAYABUAEgALAPv/5//i/+D/4v/m/+z/6v/q/+n/6P/o/+j/5v/q/+v/7//3//3//v/+//7//v/+/wEABQAJAA0AEAARABMAFgAYABkAGwAcAB0AHgAfAB8AIAAfAB8AHQAbABYAEgAPAA0ACwAJAAYAAwAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v8CAAcACQAKAAoACwAMAA0ADgANAAwACwAKAAoACgAKAAoACwAMAA4AEQAUABcAGgAbABwAHwAjACMAIQAfABwAGAAVABIAEAAOAAsACAAGAAQAAwACAAIAAgACAAIAAgACAAIAAwAFAAcABwAGAAQABQAHAAkACwANAA8AEQAUABcAGgAeACEAIwAhABwAGAAVABIAEAAOAA0ACwALAAoACgAIAAIAAAAAAAAAAAAAAAAA/////wAAAAABAAIAAgACAAQABwALAA0ADQANAAwACgAIAAcABwAIAAkACgAKAAgABwAFAAMAAgAEAAYACQANABQAGgAeAB4AGgAWAAMABgAIAAYABAACAAAA/v/8//v//P/8//v//P8CAAgADQAQABAADwARABYAHAAkAC0ANgBAAEsAUgBSAFIATgBGADwAMgAlABgADQAGAAAA/v/+//7//v8AAP///v/+//7//v/+//7//v/+////AgAGAAkACgALAA0ADgAQABEAEwAWABgAGgAcAB4AHwAfABsAFgASABAACAD2/+b/3v/f/+L/5//s/+n/6f/o/+j/6P/n/+X/6v/s//L/+//+//7//v/+//7//v///wMABwANABEAEwAWABkAGwAcAB4AIAAhACAAIQAgAB8AHQAbABgAFQARAA4ACwAJAAYABAACAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAACAAQABQAHAAkACQAKAAsACwAKAAkACgAKAAsADAANAA8AEAARABUAFwAZABgAGAAYABgAGgAaABkAFwAVABQAEwAQAA4ADAALAAcABQAEAAQABAAEAAMAAgACAAIAAwAEAAUABgAIAAgABwAGAAcACAAJAAoADAAOABEAFAAXABwAIAAkACUAIgAdABgAFQASABAADQALAAsACgAKAAkABgAAAAAAAAAAAAAAAAAAAAAA/////wAAAQACAAMABAAGAAkADgARABIAEQAPAA0ACgAHAAYABwAIAAkACgAJAAcABAABAP//AAACAAQACQAPABUAGAAZABcAEwAFAAgACgAJAAYABAACAP///f/8//z//P/8//3/BAAJAA4AEQASABEAEgAYAB8AJwAwADsARwBSAFoAWABVAFEASABAADYAJwAYAA0ABQAAAP7//v/+//7/AAD///7//v/+//7//v/+//7//v/+/wAABQAIAAwADgAQABIAFAAWABcAGQAbABsAHAAdABwAHAAYABMADwALAP3/6v/f/9n/2//h/+j/6v/q/+n/6P/o/+f/5f/o/+r/7v/0//3//v/+//7//v/+//7//v///wQACwAQABQAGAAcAB4AIQAjACIAIwAjACEAIAAdABkAFQAPAAsABwAEAAEA/////////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAABAAIABAAFAAYABwAJAAkACQAHAAoACwANAA8AEQATABQAFgAYABoAGQAXABUAFQAVABUAFAATABEADgAPABAADwAMAAwACwAJAAgABgAGAAUABgAEAAQABQAEAAUABgAGAAcACAAJAAkABwAIAAkACQAKAAwADwARABQAGAAdACMAJwAnACQAHwAaABUAEgAOAAsACQAIAAgABwAGAAIAAAAAAAAAAAAAAAAAAAD//////////wEAAgADAAQABwALABAAEwAUABMAEQAOAAsACQAHAAcACAAJAAgABwAGAAMA////////AAACAAYACwAQABQAFwAWABIABwAIAAsACwAIAAUAAgD///3//P/8//z/+//8/wIABwAMABAAEgASABQAGgAhACgAMQA9AEsAVwBdAFsAVwBSAEsAQgA3ACcAGQAOAAYAAAD+//7//v/+/wAA/v/+//7//v/+//7//v/+//7//v///wMACAANABEAEwAWABkAGwAbABwAHQAdABwAGgAZABgAFAAPAAsAAwDx/+P/2v/W/9n/3//o/+z/7//v/+z/6P/l/+P/6P/q/+7/9f/9//7//v/+//7//v/+//7//v8DAAoACgALABMAHwAiACIAIgAiACQAJAAiAB8AGwATAAwABgACAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//////wAAAQACAAQABgAHAAcABgAJAAwAEAASABUAGAAaABsAHAAcABsAFwAUABMAEwASABAADgAMAAoACgALAAwADAAMAAsACwAKAAgABwAGAAYABQADAAQAAwAFAAYABgAIAAkACgAJAAgACAAKAAkACQALAA8AEgAWABoAIAAmACkAKQAmACEAHAAXABIADgAJAAYABAADAAEA/v8AAAAAAAAAAAAAAAAAAAAA//////////8BAAEAAgAEAAcADAAQABIAEgASABEADgANAAsACQAIAAgABwAGAAUAAgD///7//v///wAAAgAFAAoADwASABUAFAARAAcACQAMAAwACgAGAAIA/v/9//z//P/8//v/+//9/wMACAANABAAEQAUABsAIwAqADMAPwBLAFYAXQBcAFcAUgBMAEIANQAmABkADgAGAAAA/v/+//7//v8AAP7//v/+//7//v/+//7//v/+//7//v8CAAgADgATABcAGgAcAB4AHwAfAB4AHQAaABYAEwASAA8ACwAGAPz/6f/Z/8z/yv/Q/97/6P/v//H/8f/u/+r/4//g/+f/6//w//b//P/+//7//v/+//7/+v/1//b//v8HAAMABQAKABUAHwAbABEAEgAcACMAIgAdABYADQAEAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7////+//7//v/+//7//v/+//7//v8BAAMABAAEAAUACQAOABIAFQAYABsAHQAeAB4AHwAdABkAFQASABEADwAMAAoACQAHAAUABgAIAAkACQAJAAkACAAHAAUABAADAAIAAQAAAAEAAwAFAAYACAAIAAgABwAHAAgACQAJAAkACwAPABMAFwAdACMAKQArACoAJwAjAB8AGgAUAA4ACQAFAAIAAAAAAP//AAAAAAAAAAAAAAAAAAAAAP///////wAAAQABAAAAAgAFAAoADQAOAA8ADwAPAA4ADQAMAAkACAAHAAUAAwABAP///v/9//3//v8AAAIABQAKAA4AEQASABIAEAAIAAsADQAOAA0ACQAEAAAA///+//z/+//7//v/+/8AAAYACwAPABIAFgAcACQALQA3AEAASgBUAFsAWwBVAFEATABCADQAJgAZAA4ABgAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AQAJAA8AFQAZAB0AIAAhACEAIQAfABkAEwAQAA4ADAAKAAYA///x/9//zP/E/8L/yP/X/+f/8P/y//H/7//r/+P/5P/p/+3/9f/2//v//v/+//7//v/+//T/7//v//r/BQAEAAEA/f8GAA8AFAAKAAoAFQAfACEAGgAPAAYA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAACAAIAAQD///7//v/+//7//v/+//7//v8AAAIAAgADAAoAEAATABYAGQAdAB4AHQAdACAAHwAbABcAEgAPAAwACQAHAAUAAwABAAIAAgACAAQABAADAAMAAgAAAP//////////AAABAAIAAwADAAUABQAFAAUABgAHAAgABwAIAAsADgAUABoAIAAmACoAKwAqACcAJQAhAB0AFwAQAAkAAwAAAP7//v/+//7///8AAAAAAAAAAAAAAAD///////8AAAAAAAAAAAAAAwAGAAgACgALAAwADQANAAwACwAJAAgABgADAAAA//////7//v/9//7///8CAAUACgAOAA8ADwAPAA0ACQALAA0ADgAOAAsABwADAAEA///8//v/+//7//v///8FAAoADwATABcAHAAkAC4AOABBAEoAVABbAFsAVgBSAE4ARQA2ACcAGgAPAAYAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wEACQAQABYAGwAeAB4AIAAhACIAHQAVABAADQAKAAgABQABAPn/7f/b/8j/wv/B/8T/z//m/+7/8f/x/+7/6v/i/+b/6//y//b/9v/7//7//v/+//7//v/0/+//8P/2////AgAAAPn/AQAFAAwADAAIAA4AGwAgABgACgAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8BAAUABgAGAAQAAQD+//7//v/+//7//v/+//7//v///wAABQAMABAAFAAYABoAHAAbABkAGgAcAB0AGwAWABAADAAIAAUAAwABAAAAAAD///////8AAAAAAAD/////////////AgAFAAQABAAEAAMABAAEAAMAAwADAAMABAAEAAUABwAKAA8AFgAcACIAJwApACoAKQAnACUAIwAfABkAEgAJAAIA/v/+//7//v/+//7///8AAAAAAAAAAAAA//////////8AAAAAAAAAAAIABAAGAAgACgAKAAsACwALAAoACQAIAAUAAQD+//7//v/+//7//////wAAAgAFAAkADAANAA0ADAAJAAkACwAMAA0ADQAMAAkABQADAAAA/P/7//v/+//8////BAAKABAAFAAYAB0AJQAuADgAQABJAFQAXABeAFoAVQBQAEYAOAAoABoADwAGAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8BAAoAEQAWABoAGQAXABYAGQAdABoAEwAPAAsACAAEAAEA/v/7/+3/2f/I/8H/v//A/9H/5v/r/+7/7v/r/+b/5P/o/+z/9P/2//b/+//+//7//v/+//7/+//z//L/9P/5/wEA/f/5//b/+f8BAAkABwAIABMAGwAUAAYA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAQADAAQABwAJAAkACAAGAAMA///+//7//v/+//7//v/+//7//v8BAAcADAAQABQAFwAYABkAGQAYABgAGgAcABgAEgANAAgABQACAAAA////////////////////////AAABAAAAAAADAAcACAAGAAYABgAFAAMAAwADAAMAAwADAAMABAAFAAcACgAOABQAGQAhACYAKAApACgAJwAlACMAHwAZABEACAAAAP7//v/+//7//v/+//7/AAAAAAAAAAAAAP///////////////wAAAQACAAMABgAIAAkACQAJAAkACgAJAAgABwAEAAAA///+//3//v///wAAAQACAAQABgAJAAsADAALAAkABQAJAAsADAANAA0ADAAJAAUAAgD///v/+//7//v//P8AAAQACgAQABUAGgAgACYALwA3AD8ASABTAF0AYABdAFcAUABGADgAKQAcABAABwABAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AQAKABAAFQAWABMADwAOABAAFQAYABEADQAKAAUAAgD+//7//f/u/9j/x/+9/7b/vf/S/+T/6f/o/+j/5f/h/+T/5//t//f/9v/2//z//v/+//7//v/+//7//f/1//b/9//9/wMA+P/1//T/9//9/wUA//8AABEADAACAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AQADAAUACAAJAAsACwALAAkACAAFAAEA/v/+//7//v/+//7//v/+//7/AQAHAAsADwASABQAFQAXABgAGAAYABkAGQAUAA4ACgAGAAMAAAD///////////////////////8BAAIAAwADAAMABgAJAAkACAAHAAYABQAEAAMAAwADAAMAAwADAAYABwAIAAoADQAQABQAHwAkACYAJwAmACYAJAAiAB4AFwAPAAUA/v/+//7//v/+//7//v/+/wAAAAAAAAAAAAD////////+//////8AAAAAAQACAAUABwAJAAkACQAJAAoACQAIAAYABAADAAEA/v/+////AAAAAAEAAwAEAAYACQAKAAoACAAGAAEACAAKAAwADQANAAsABwADAP///P/7//v/+//7//z/AQAFAAwAEgAYAB0AIwAqADIAOQA/AEYAUQBcAF8AXQBZAFIARwA5ACsAHgASAAgAAgAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+/wEACQAPABMAEgAOAAsACgAMAA8AFAAPAAsABwAEAP///v/9//n/8v/b/8X/uf+0/77/zv/Y/+X/4v/i/+H/3//j/+n/8f/3//f/9v/8//7//v/+//7//v/+//7//v/5//j/+v8BAP3/9P/w/+3/8v/5/+z/5//3/wAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8BAAQABgAKAAwADQAOAA4ADAALAAkABgADAAAA/v/+//7//v/+//7//v/+/wEABQAKAA0ADwARABMAFgAXABcAFwAXABUAEAALAAgABQABAP///////////////////////wAAAQADAAUABQABAAMABwAJAAgABwAGAAUABAAEAAQABAAFAAYABgAIAAoACwAMAA0ADgARABwAIQAjACQAJAAkACIAIAAbABQACwACAP7//v/+//7//v/+//7///8AAAAAAAAAAAAA/////////v/+/////////wAAAQADAAYACQAJAAgACAAJAAgACAAHAAcABgACAP///v//////AAAAAAIAAwAEAAcACAAHAAQAAQD7/wYACQALAAwACwAIAAUAAQD9//v/+//7//v/+//+/wQACQAPABYAHAAhACgAMAA2ADsAPwBGAFAAWQBdAFwAWQBTAEkAPAAtACAAEwAJAAIAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7/AAAAAAUADAAPAA4ACgAIAAgACgAMAA8ADQAIAAQAAAD+//7/+//1//X/4v/K/7j/tf+2/8H/zf/a/97/3f/c/9j/5P/t//X/+f/7//j/+//+//7//v/+//7//v/+//7//v/6//v//f/+//L/3f/U/9f/3//c/9z/6v/5//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAABAAGAAkADQAPABEAEgARAA4ADAAJAAcABAABAAAA/v/+//7//v/+//7//v8BAAMACAALAA0ADwARABMAFAAUABUAEwAQAA0ACQAGAAMA//////////////////////////8AAAIABAAFAAEAAgAEAAYACQAKAAcABQAFAAQABQAFAAUABQAHAAcACQAKAAsADAAOABAAEQAXABsAHgAfACAAIAAfABwAFwAQAAgA///+//7//v/+//7//v/+////AAAAAAAAAAAAAAAA//////7//v////////8AAAEAAgAFAAgACAAHAAcABwAIAAoACgAJAAcAAwD///7//v////////8AAAAAAQADAAUAAwAAAPv/+/8EAAYACQAKAAkABgADAP//+//7//v/+//7//v/AQAIAA4AFAAcACIAJgAuADYAOgA8AD8ARQBPAFcAWwBcAFoAVABLAD4ALwAgABMACQACAAAAAAD///7//v/+//7//v/+//7//v/+//7//v8AAAAA/v8CAAcACwAJAAYABQAEAAQABwAKAAgABgACAP7//v/9//j/9f/z/+7/3P/G/7r/s/+1/7v/xv/W/9b/1P/d/+j/8//5//3//v/8//v//v/+//7//v/+//7//v/+//7/AwD9//z/9//q/9L/xv/J/83/0f/U/+X/+P/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8CAAQACAAMABAAEwAVABUAEgAPAA0ACgAHAAUAAwACAP///v/+//7//v/+//7/AAAFAAgACgALAA0AEAARABEAEQARAA8ADAAKAAcABAABAP//////////////////////////AQADAAUABgAGAAQABgAIAAoADgAHAAYABAAEAAQABAAEAAUABgAHAAkACgALAAwADQAPAA8AEAATABYAFwAaABwAHAAZABMADAAEAP7//v/+//7//v/+//7///8AAAAAAAAAAAAAAAAAAAEAAQABAAAAAAAAAAAAAAABAAMABgAJAAgACAAJAAsADAAMAAsACgAHAAQAAgAAAP/////+//3//f/+////AQABAP//+//7//v/BAADAAYACAAHAAUAAgD+//v/+//7//v/+//+/wQACwARABkAIgAoAC0ANAA8AEAAQgBEAEgAUABWAFoAXwBfAFkATQA/ADAAIAATAAkAAgAAAAAA///+//7//v/+//7//v/+//7//v/+/wAAAAD///7/AAADAAYABAACAAEAAAAAAAIABQAFAAMAAAD+//7//P/1//X/8f/w/+z/2//G/7L/r/+x/7r/xP/R/9D/4f/v//n///8CAAMAAQD///7//v/+//7//v/+//7//v8AAAIAAAD4//T/5//X/8T/xf/F/8X/z//c//T//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AgAGAAoADwAUABUAFgAVABMAEAAMAAgABgAGAAQAAwACAAEAAQABAAAAAAAAAAEABQAHAAgACQALAA0ADQAOAA4ADgAMAAkABwAFAAIAAAD//////////////////////////wEAAwAFAAoACQAHAAcACAALABEADAAIAAgABwAFAAUABQAEAAQABgAIAAkACgALAAwADQAOAA4ADgAPABAAFAAXABcAFAAPAAgAAQD+//7//v/+//7//v/+////AAAAAAAAAAAAAAAAAQACAAMABAAGAAcABwAIAAkACgAMAA8ADwANAA0ADgAPAA4ADQALAAkABgAFAAUAAgD///3//P/7//v/+//9//3/+//7//v/+//7/wkABAAEAAYABgAEAAEA///9//v/+//8/wAABAAJAA8AFgAgACkALwAzADkAQgBJAE0ATwBSAFcAWgBbAGAAYgBbAE0APgAvACAAEwAJAAIAAAAAAP///v/+//7//v/+//7//v/+//7///8AAAAA///+////AAAAAP7//v/+//7//v/+//7/AAAAAP7//v/+//r/9f/1//P/8f/s/+D/0v+9/7P/sf+1/77/yv/b/+X/9f8BAAsADQAIAAcABAAEAAIA//8CAAEAAQABAAAAAQACAAIA+f/1//D/4//K/8b/wf/A/9D/3P/1//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAQACAAOABQAFgAWABYAFAASAA8ADAAHAAUABQAFAAUABAAFAAUABAAFAAQAAwADAAUABgAGAAcACAAKAAsACgAJAAgABgAFAAMAAgAAAP////////////////////////////8AAAMABQALAAgABwAGAAMABQAIAA4ADQALAAoACAAIAAcABgAGAAUABgAGAAYACAAJAAoACwALAAsACgALAA0AEAARAA4ACgAEAP7//v/+//7//v/+//7//v/+////AAAAAAAAAAABAAEAAwAEAAcACgAMAA4ADwAQABEAEwAVABYAEwASABMAFAARAA4ADAAJAAYABQAEAAAA/P/7//v/+//7//v/+//7//v/+//7//v/+/8RAAsABwAGAAYABAACAAAA/////wEABAAHAAsAEAAWAB4AKAAxADYAOgBBAEsAUwBXAFoAXwBhAGAAXgBgAGEAWgBLAD0ALwAhABMACQACAAAAAAAAAP7//v/+//7//v/+//7//v/+//7//////////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//f/3//b/9v/3//T/6v/e/9b/zv+7/7b/t/+5/8T/2f/n//j/DAAUABQAEQAMAAoACAAIAAUABwAIAAcABQAEAAMAAgAAAP7//v/4/+f/0v/H/8L/v//S/+L/+//+//7//v/+//7//v/+//7//v/+//7//v8AAAEABAAIAA0AEwAXABYAFQAUABIAEAAOAAsABwAFAAUABgAGAAYABwAHAAYABgAHAAYABQAFAAUABQAGAAcACAAIAAcABQACAAAAAAD/////////////////////////////////////AAACAAEABwAGAAUA///8//7/AgAIABAADQANAA0ADAALAAoACQAIAAYABgAGAAYABgAGAAcABwAHAAcABgAHAAgACAAHAAUAAQD+//7//v/+//7//v/+//7//v/+/wAAAAAAAAAAAQACAAMABQAIAA0AEQAUABUAFQAWABcAGQAbABkAGAAYABcAFAARAA4ACgAHAAUAAQD8//v/+//7//v/+//7//v/+//7//v/+//7//v/GgAUAA8ACwAIAAQAAgADAAUABwAJAAwADwATABoAIQApADIAOQA9AEMASwBWAF0AXwBjAGsAbABnAGIAYQBgAFgASwA9ADAAIQAUAAkAAgAAAAAAAAAAAP7//v/+//7//v/+//7//v/+//7///////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//v/9f/2//f/9v/u/+X/3v/Y/9P/w/+9/7r/uf+8/9L/5v/2/wwAFwAYABcAEgAPAA4ADAAOAA8ADwANAAoABwAEAAAA/v/+//7/+P/s/9z/zP/D/8b/2//s//z//v/+//7//v/+//7//v/+//7//v8AAAIABAAHAAgADQARABQAFAATABIAEQAQAA4ADAAKAAgABwAHAAgACAAIAAgACAAIAAgACAAIAAcABwAFAAUABQAGAAYABQAEAAIAAAD/////////////////////////////////////////////AQD+/wUABgAFAPz/9v/1//n/AQALABAAEQARABEAEQAPAA4ACwAIAAcABwAGAAYABQAEAAQABAACAAIAAQACAAIAAgABAP///v/+//7//v/+//7//v/+//7//v///wAAAAAAAAEAAgAEAAYACgAPABUAGAAZABoAGgAaABwAHwAgAB4AHAAaABgAFQARAA0ACgAGAAAA+//7//v/+//7//v/+//7//v/+//7//v/+//7/yMAHAAVABEADQAKAAgACQAMAA4AEAAUABcAGwAjACwANQA8AEEARABJAFMAYABoAGsAcAB3AHgAbwBmAGIAXwBWAEoAPQAwACIAFAAKAAIAAAAAAAAAAAAAAP7//v/+//7//v/+//7//v/+///////+//7//v/+//7//v/+//7//v/+//7//v/+//7//f/4//X/9f/1/+//6f/i/93/2P/P/8f/v/+4/7T/s//I/9//7/8PABgAGwAaABcAFAATABMAEwAWABcAEwAOAAoABQD+//7//v/+//j/7//j/9b/v//D/9j/6v/6//7//v/+//7//v/+//7//v///wEAAwAGAAgACwARABEAEgAQABAADwAPAA4ADAALAAoACQAJAAkACgALAAoACgAKAAoACgAKAAoACQAIAAcABQAFAAUABAAEAAQAAwABAP///////wAA//////////////////////////////////8AAAEA/f8BAAUABAD5//P/8//0//v/AgAIABEAFQAUABQAEwASABEADwANAAsACAAGAAQAAwACAP///v/+//7//v/+/wAAAAD///7//v/+//7//v/+//7//v/+//7///8AAAAAAAAAAAEAAwAHAAsAEAAVABkAHAAeAB4AHQAfACIAJQAlACMAIQAgABwAFwATABAACgACAPv/+//7//v/+//7//v/+//7//v/+//7//v/+/8pACIAGwAWABEADgANAA4AEQATABcAHAAfACMAKgAzAD0AQwBHAEkATQBWAGYAcQB2AH0AgwCCAHgAawBjAF4AVgBJADwALwAhABQACgACAAAAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//z/9v/1//X/8v/t/+b/4P/c/9X/zP/F/7v/sf+p/6j/vv/Y/+3/CQAXABwAHAAcABoAGAAaABwAHgAdABgAEwANAAYAAAD+//7//v/4/+//4P/Q/7v/v//P/+H/8//8//7//v/+//7//v///wIABAAHAAgACwAPABIAEwASAA4ACwAJAAgABwAIAAoACgAJAAkACgALAAsADAAMAAwACwALAAsACwAKAAoACQAHAAYABgAFAAQABAACAAIAAQD///////8AAAAA//////////////////8AAAAA//8AAAEAAQACAP///f8DAAQA/P/1//P/9f/5////BwAOABgAGgAZABgAFgAUABIADwAMAAkABQADAAAA///+//7//v/+//7//v/+///////+//7//v/+//7//v/+//7//v/+/wAAAAAAAAAAAAABAAMABwALABAAFAAYABwAHgAfAB8AIAAkACgAKgArACwAKgAlACAAGwAWABAABwD+//v/+//7//v/+//7//v/+//7//v/+//7//v/LQAnACEAGwAXABQAEwAUABYAGAAcACEAJgAqAC8ANwBAAEcASwBOAFQAXQBsAHcAfgCHAIsAigCCAHIAZABcAFQASAA8AC4AIAATAAkAAgAAAAAAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/7//X/9f/1//L/7f/k/9z/1//O/87/xP++/7L/q/+r/77/1v/q////EAAaAB8AIQAiACIAIwAkACQAIQAbABYADwAHAP///v/+//7/+P/v/93/yP+5/73/yf/e//D/+P/+//7//v/+/wAABAAGAAkADAANABAAFgAYABQAEAALAAYABQAFAAYABwAIAAoACgAKAAsADQANAA0ADwAPAA4ADQAMAAsACgAKAAgABwAGAAcABgAFAAQAAwACAP///////wAAAAAAAP//////////AQACAAQABAAEAAMAAwADAAMAAwADAP//BAAEAAAA+f/4//j/+////wcAEQAbACAAHQAcABkAFgATAA8ACwAIAAUAAQD+//7//v/+//7//v/+//7//v////7//v/+//7//v/+//7//v/+//7//v8AAAAAAAAAAAAAAQACAAYACgAPABMAFwAbAB4AHwAgACIAJgArADAAMwA2ADUALwApACMAHAAUAAwABAD8//v/+//7//v/+//7//v/+//7//v/+//8/zEAKwAlACAAHAAbABoAGgAbAB4AIQAmACsAMAA1AD0ARABKAE4AVQBdAGYAdQCCAIkAkACUAJQAjAB6AGcAXABSAEgAOwAtAB4AEgAJAAIAAAAAAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/+v/1//X/9f/0/+//5f/c/9X/z//O/8v/xf+//7r/tv++/9T/4//w/wAAGQAhACQAJgAoACgAKAAnACUAHwAYABAABwD+//7//v/+//n/8f/b/8L/tv+9/8z/4//w//j//v/+//7//v8DAAcACwANAA8AEgAUABUAFAASAAwABwAFAAUABQAFAAUABgAIAAoACwAOAA8AEAAQABEAEgAQAA8ADQAMAAoACQAHAAYABwAHAAYABQAFAAUAAwAAAP////8AAAAAAAD///////8AAAQABgAIAAgACAAHAAUABQAEAAUAAgD//wMABgACAAAA/P/7//3/AgAKABMAHQAhACEAIQAbABgAFAAPAAoABgAEAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAAAAAAAAAAAAAAAAgAFAAkADgATABgAHAAeACAAIgAnACwANAA7AD4APwA9ADcAMQArACIAGQASAAoAAwD8//v/+//7//v/+//7//v/+//7//v//f80AC4AKQAkACEAIgAhACAAIAAiACUAKgAxADcAPABCAEcASwBRAFsAZgBxAH4AiwCTAJoAoACgAJYAgwBvAGAAVABIADoAKwAdABEACAACAAAAAAAAAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//r/9f/1//X/9f/z/+n/3f/V/9D/z//O/8j/wv+7/7z/u//O/97/6v/3/xAAIgAmACcAKAApACgAJwAlAB8AGAAPAAcA/v/+//7//v/+//n/3//G/7b/vv/O/+f/8f/5//7//v/+/wAABQAJAAwAEAAUABYAFgAUABMADwAIAAUABQAFAAYABQAFAAUABgAIAA0AEQATABMAFAAVABUAEwAPAA4ADAALAAgABAAEAAYABgAFAAQABQAFAAUAAwABAP///////////////wAAAgAFAAgACQAKAAkACQAIAAcABwAHAAEA/v8BAAgABAACAPz///8BAAUADAAXABoAHwAkACMAGwAWABMAEQAMAAUAAgD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAAAAAAAAAAAAAAAAEABAAIAA0AEgAYAB0AIAAiACYALQA2AD8ARgBHAEUAQQA8ADgAMgAoAB8AGAARAAgA///7//v/+//7//v/+//7//v/+//7//7/NQAvACsAJwAlACYAJwAmACUAJQAnAC0ANQA8AEIARgBJAE4AWABmAHQAfQCIAJIAmwCkAKsAqgCfAI0AeABmAFgASgA5ACoAHAAQAAcAAgAAAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/6//X/9f/1//X/9v/s/93/1f/Q/9H/0//K/8L/uf+5/7z/x//W/+X/9P8PACIAJgAoACgAKAAoACcAJAAeABcADwAFAP7//v/+//7//v/3/9r/u/+y/77/zv/q//H/+v/+//7//v/+/wQACQAOABQAFwAYABcAFAAQAAwABwAFAAUABgAHAAYABQAFAAUACQAOABMAFQAWABYAGAAXABQAEAAOAA0ADAAJAAQAAQACAAQABAAEAAQABQAFAAUAAwACAP////////////8AAAIABQAIAAkACgAKAAoACgAKAAoACgAEAAIAAAAKAAgABQD+////AwALAA4AFAAXABwAHwAhABsAFgASABAACwAEAP///v/+//7//v/+//7//v/+//7//v////7//v/+//7//v/+//7//v/+//7/AAAAAAAAAAAAAAAAAAABAAMABwAMABEAGAAeACIAJQAqADQAPwBHAE0ATQBJAEMAQAA9ADgALwAmAB8AFwANAAMA+//7//v/+//7//v/+//7//v/+//+/zQALwAtACoAKAAoACsALAArACgAKQAtADUAPgBFAEkATgBWAGQAdACCAIoAlACdAKYAsAC2ALcArACZAIEAbABcAEwAOgApABsADwAHAAIAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/+v/1//X/9f/2//n/7f/g/9f/0P/W/9P/0P/L/7//tf+0/7f/z//g//X/DwAfACUAJwAoACgAJwAmACIAHAAUAAwAAgD+//7//v/+//7/8//T/7f/sv+9/9P/7f/x//r//v/+//7//v8CAAgADgAVABYAFwAWABQADwALAAYABQAGAAcABgAGAAUABQAFAAkADwAWABgAGAAZABoAGAAUABEADwANAAwACAAEAAAAAAABAAIAAgACAAQABQAFAAQAAgD//////////wAAAQACAAMABgAIAAoACgALAAwADQANAA0ADQAKAAoACwAOAAsABwAFAAgACQAMABIAFgAYABwAHQAZABMADwALAAcAAwABAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAAAAAAAAAAAAAP//AQADAAcACwAQABcAHwAkACkAMAA7AEcAUABTAFAASwBHAEQAQwA+ADUALQAlABwAEQAHAP//+//7//v/+//7//v/+//7//v//v81ADIAMQAuACoAKgAuADEAMAAsACoALAAxADoARQBNAFYAYQBvAIEAjgCYAKIAqgCzALwAxADGAL0ApwCMAHMAXwBNADoAKQAaAA8ABwACAAAAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//v/9f/1//X/9f/4/+7/6f/d/9f/1f/V/9X/0P/H/77/uP+w/7H/1f/t/wgAHgAkACcAJwAnACYAJAAfABkAEgAJAAEA/v/+//7//v/+//H/zv+z/7X/vf/U/+7/8f/6//7//v/+//7/AgAJAA4AEwAVABUAEwAQAA0ACgAFAAUABQAEAAMAAwAFAAUABgAKABAAFgAaABoAGAAZABYAEwARAA8ADQALAAgABAABAAAAAAD///////8CAAQABAADAAEA//////////8AAAAAAAACAAUACAAJAAsADAANAA4ADgARABMAEgAKAAsADgAMAAoABwAIAAsADAAQABQAFQAZABsAFwARAAwACAACAP//AAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAAAAAAAAAAAAAAAAAD//wAAAwAGAAsAEAAYACAAJwAtADcAQwBPAFgAWABTAE0ASABGAEUAQQA6ADIAKwAhABYADAAEAPz/+//7//v/+//7//v/+//7//7/OgA3ADQAMAAtAC0AMQA0ADMALgArACsALgA3AEUAUgBfAGwAegCLAJkApQCvALYAvQDHANAA0gDIALMAmAB8AGMATwA7ACkAGgAPAAcAAgAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/6//X/9f/1//X/9v/u/+z/5v/V/9T/2f/b/9T/xv+9/7j/rf+u/7L/3f/8/xYAIQAkACUAJQAjAB8AGgAUAA4ABgD+//7//v/+//7//v/s/8n/s/+y/7j/0f/u//D/+P/+//7//v/+/wMACwANAA8AEQASAA8ADAAKAAYABQAFAAMAAAD+////AgAEAAUACQAPABYAGgAaABcAFgAUABIAEAAPAAwACwAIAAQAAgAAAP////////////8BAAIAAQAAAP//////////////////AQAFAAcACAAKAAwADgAPABAAFAATABEADAALABEADwANAAkACAAKAAoADQASABIAFgAYABMADwAJAP/////9//v//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAAAAAAAAAAAAAAA//8AAAMABgALABEAGQAiACoAMwA9AEgAVABcAFsAVQBQAEsARgBFAEIAPAA2ADAAJwAdABMACgACAPv/+//7//v/+//7//v//P///z8APAA3ADMALwAuADIANgA1ADAALgAuADEAOgBJAFgAZQByAIAAjgCdAKwAtgC8AMMAzADTANMAyAC2AJ0AgABnAFIAPgAqABoADgAHAAIAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/+v/1//X/9f/0//L/6//r/+f/1v/a/+T/4P/M/63/rP+v/67/t/+5/8P/5P/7/xEAHgAgACEAHgAZABUAEAAJAAMA/P/9//7//v/+//7/6//L/7b/tf/B/9P/7P/w//j//v/+//7//v8EAAcACAAKAAsADAALAAoACAAGAAcABQAAAPr/+P/5//3//P8AAAYACgARABcAFwAWABQAEwAQAA4ADgAMAAsACQAFAAIA/////////////wEAAQAAAP///////////////////////wEABAAGAAgACgAMAA8AEQASABEAEwAVABMADAANABEADwAOAAsACgAJAAwAEAAPABEAFAASAAwABQD8//z/+v/4//z//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAAAAAAAAAAAAAAAAP//AAADAAYACwARABkAIwAuADkAQwBKAFUAXwBfAFkAUwBOAEkARgBDAD0ANgAwACsAIwAaABEACQAAAPv/+//7//v/+//7//z///8/AD4AOQA0ADAALwAyADYANgA1ADMANAA2AD8ATgBbAGUAcAB+AI0AnACqALMAtwC/AMgAzgDLAMEAsgCbAIEAaQBUAD4AKgAaAA8ABwACAAAAAAD+//7//v/+//7//v/+//7////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/9//r/9f/1//X/8P/t/+X/5v/e/9j/5P/i/8b/of+L/5v/pf+2/8D/w//H/87/z//0/w0AGgAZABcAEwAOAAkABAD///n/+f/9//7//v/8/+j/zf+3/7j/x//c/+z/9//+//7//v/+//7/AQADAAQABQAGAAcABwAIAAkABgAHAAQA/v/5//X/8//z//P/9f8EAAcADAATABUAFQAUABIAEAAOAA0ADAALAAoACAAEAAAA//////////8AAAAAAAD/////////////////////AAABAAIABAAHAAkADAAOABIAFQATABQAFQAUABMADgAQABUAEgAOAAsABwAJAA4ADQANAA0ACwAEAAEA/P/7//n/+v/6//7//v/6//n//v8AAAAAAAAAAAAA///+//7//v/+//7//v/+////AAAAAAAAAAAAAAAAAAD//wAAAwAHAAsAEQAZACQAMAA8AEUASgBUAGAAYwBdAFYAUQBOAEoARQA/ADcAMAAqACUAIAAaABMACgAAAPv/+//7//v/+//8//7/PAA7ADgANAAyADIANAA3ADkAOgA5ADcAOQBDAFEAXQBkAG4AfQCMAJoApACqAK4AtQDBAMgAxgC7AKsAlQB+AGgAUgA8ACkAGgAPAAcAAgAAAAAA/v/+//7//v/+//7//v/+/////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//f/4//X/9f/y/+7/6f/i/+L/2f/W/+D/2/+z/4f/kv+q/6j/uf/H/87/0f/X/9X/0//y/wkAEgAPAAwABwACAPz/9//1//P/+P/7//3/+P/r/9H/uP+0/8b/0P/j//r//v/+//7//v/+////AAAAAAAAAQACAAMAAwAEAAQABwAFAAAA+//u/+f/3P/X/+v/AQAFAAkADwATABQAFAASAA4ADgANAAwADAALAAkABgACAP///////////////////////////////////////wAAAQABAAMABgAHAAoADAARABUAFgAaABwAGgAZABcAEQAOABMADgAHAP7/AQAJAAkACAAHAAUABAAIAAkABAD8//f//P8BAAMA/P/8//v/+/8AAAEAAQACAAEA/v/+//7//v/+//7//v8AAAAAAAAAAAAAAAAAAAAAAAABAAMABwAMABIAGgAlADIAPQBGAE0AVQBgAGMAXwBbAFgAVgBRAEoARAA7ADMALQAqACgAJQAfABcACwD///v/+//7//v//f/+/zsAOAA3ADUANQA3ADoAPAA+AD8APQA6AD0ASABVAGEAaABxAH8AjACVAJoAoACoALAAuwDDAMIAtQChAIsAdwBkAE8AOQAoABoADwAGAAIAAAAAAP7//v/+//7//v/+//7//v////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//v/9f/1//X/8f/t/+j/4f/d/9f/1v/f/83/pf+a/6r/t/+z/8D/yv/T/8r/zf/R/9T/0P/t//7/BAADAAAA+v/1//H/8P/w//L/9v/4//X/7v/d/8H/tP+3/8H/z//l//D/+P/9//7//v/+//z/+//7//z//v///wAAAAADAAMAAQD///f/6f/i/8z/x//u/wEABgAIAAsAEQAUABQAEQAPAA4ADQAMAAsACwAJAAYAAwAAAP///////////////////////////////////////wAAAQADAAMABAAGAAoADwAUABsAHAAdAB4AGQAZAA8ABQASAA0AAgD4//z/BAAHAAgABwAHAAoACQAQAAgAAAACAAYABAAEAPz//P/8//3//f8AAAMABAABAP3///////7//v/+//7/AAAAAAAAAAAAAAAAAAAAAAAAAgAEAAgADAATABsAJwA0AD8ASgBTAFsAYABgAGAAYgBjAGEAXABWAFAARwA+ADkANQA0ADIALQAjABcACgD9//v/+//7//z//f87ADgANwA5ADoAPgBCAEUARgBFAEEAPgBDAE0AWABkAG4AdQCAAIoAjwCSAJsApwCxALkAvQC6AKwAmACEAHEAXwBKADYAJQAYAA0ABgABAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//f/5//X/9f/0/+//7P/n/9//2f/S/9H/1//D/6f/rP/D/7r/tP+0/7v/v//F/8L/w//E/8z/zv/m//D/9//4//L/7//s/+3/7v/w//H/8f/y/+//5v/M/7T/qP+u/7n/zv/f/+f/8////////v/7//r/+f/5//n/+//9//7/AQAAAP7/+//x/+b/1P+5/8n/9v8GAAkACQAKAA4AEgATABAADwANAAwACwAKAAkACAAGAAMAAgAAAP////8AAAAA/////////////////////////////wAAAgAAAAEABAAIAA4AFQAbACMAJgAhABkAGAAUAAcACgALAPz/+P8FAA0ADQAJAA0ADQAMAAsADgAEAAIA+v////f/9v/4//f/+v/1//f/+//4//T/8f/1//v////+//7//v/+/wAAAAAAAAAAAAAAAAAAAAABAAMABgAKAA4AFQAeACsAOQBFAFEAXABjAGUAZQBpAG4AcABuAGgAYwBeAFcAUABLAEYAQgA/ADkAMAAjABQABwD7//v/+//7//v/PQA5ADkAPABAAEYASwBOAE0ASwBHAEYASwBQAFYAYQBuAHYAfwCHAIsAjwCYAKYAsQC2ALgAtAClAJMAgQBtAFkARwA0ACMAFQAMAAUAAQAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//3/+P/1//X/8//v/+z/5v/d/9b/1P/U/+X/2P+9/7r/wf++/7L/n/+c/6f/t/+4/7T/uv/A/8r/2P/f/+f/7//t/+n/5//p/+z/7P/u//D/9v8AAO//y/+r/5T/lf+Z/67/xv/R/97/7v/v/+z/8P/1//n/+f/5//n/+//9/////f/7//T/6f/i/8n/tv/X/wMADgANAAwADAAMAA0ADQAMAAsACgAJAAgABwAHAAYABAADAAIAAgABAAAAAAAAAAAA/////////////////////////////////v///wMACAAOABYAHQAkACcAIwAZABgAFwAOAAoABAAAAAYAEQATABIADQAMAAsACAADAPb/6//r/93/5P/i/+H/5//n/+H/1f/a/+X/5f/i/+X/6v/v//b/9//5//7//v8AAAAAAAAAAAAAAAAAAAEAAgAFAAkADQATABoAIwAxAEAATABYAGIAagBvAHIAeAB9AH8AfQB2AHIAbwBqAGMAXABVAE8ASgBEADoALQAdAA8AAgD7//v/+//7/z0AOgA7AEAARwBOAFQAVwBWAFQAUgBSAFQAVQBXAF8AbAB2AH4AhQCKAI4AlACfAKkArgCvAKsAnwCPAH0AaABUAEMAMgAhABMACgAEAAEAAAAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/8//f/9f/1//T/7//t/+X/3P/U/9P/1P/d/9P/wP+9/77/u/+r/5j/jv+b/7L/u/+y/67/wf/I/8X/1//c/+H/5P/k/+P/5f/n/+j/6v/o/+7/9v/k/8L/oP+P/4//jv+f/7H/vv/Q/9D/0f/Y/9//6f/y//f/9//4//n/+//7//j/7v/o/+b/2v+7/7H/4P8KABEADwALAAgACAAIAAUACAAJAAgABwAHAAUABAADAAMAAwACAAIAAgACAAIAAQAAAAAAAAD///////////////////////////z//f8CAAcADgAWAB4AJAAmACIAGQAXABYADgALAAcADgAQABIAEQANAAYA9//1//T/7v/q/+H/3f/U/9L/3v/Z/+D/5v/l/9j/0f/P/9f/1//X/93/5//q/+v/7v/6//7/AAAAAAAAAAAAAAAAAAABAAQABwAMABIAGQAhACoAOABGAFMAXgBnAHEAegCAAIYAiwCPAI8AiQCEAIMAfQBzAGkAYABZAFIASwBBADQAJAAVAAkA/f/7//v/+/8/AD4APwBGAE4AVgBdAGAAXgBcAF0AXwBfAGAAZABqAHMAfACBAIUAiwCPAI8AlACaAKAAogChAJcAiQB3AGMAUABAAC8AHwASAAkABAABAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/+//2//X/9f/1//H/7P/i/9T/z//U/9n/1v/O/7z/v/+8/7D/pv+c/5P/pv+8/8z/wf+y/7f/wf/M/83/zP/d/+D/4f/q//L/7v/u/+r/4v/e/93/w/+z/6T/nP+a/5f/nf+m/6v/uv+0/7T/tv/A/83/1//f/+f/7P/z//b/9f/x/+f/4v/g/8P/rv+t/97/DAARAA4ACgAGAAUABAACAAYABwAGAAYABQADAAEAAQACAAMAAwACAAIAAgADAAIAAQAAAAAA////////AAAAAP/////////////8//v///8FAA0AFQAdACMAJgAhAB0AGAAVAAwADwAIAAYACgAPAAgA9v/y/+z/5//l/97/3f/V/8v/u//F/8z/y//V/97/5P/a/8//yf/S/9j/1//Y/9z/4P/i/+P/8f/+////AAAAAAAAAAAAAPr//v8EAAoAEAAXAB8AKAAyAD4ATABYAGIAagB3AIMAjACTAJgAnACdAJcAlQCUAIwAgQB1AGwAZQBcAFIARwA5ACkAGgAPAAQA+//7//v/RwBHAEkAUABXAF4AZABoAGgAZwBoAGgAaABsAHQAeQB+AIIAhgCJAI4AkQCQAI8AkwCYAJoAmACRAIMAcgBfAE0APQAsAB0AEAAIAAMAAQAAAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//v/9f/1//X/9P/x/+v/3v/R/8z/0//Z/9D/uv+5/8j/wP+3/63/pf+i/7z/y//O/9L/xP+y/67/uP/G/8z/1P/h/+P/7f/y//H/9P/q/9z/0//E/6r/ov+q/7D/rf+o/6H/ov+m/6r/qP+v/6r/pv+1/7r/wf/J/9v/2v/b/97/3v/i/9z/yP+4/6n/qv/a/wMADwANAAkABgAEAAEAAQACAAMAAwADAAEA/////wAAAQACAAIAAQABAAIAAwADAAEAAAAAAAAAAAABAAEAAQAAAAAA///9//n/9v/3//j//P8FAA8AGQAhACQAIAAdABcAFwAQABQAEgACAPz/CwD1//H/6//j/9//3P/Q/83/zP/L/8H/x//J/9P/4f/n/+P/2v/H/8D/vf/U/9f/2P/Z/9j/2P/Y/+L/9v/8//7//v/+//7//f/p//D/+f8EABAAGgAkADAAOgBFAFIAXQBkAGoAdwCGAJIAmwCfAKEAoQCdAJwAnQCXAIwAgAB4AHEAZgBZAEwAPgAvACAAFAAKAP//+//7/08AUABUAFoAYgBoAG4AcwB0AHIAcQBuAGwAcwB9AIIAhACFAIcAjACQAJQAlQCSAJMAlACTAI8AiAB9AG8AXgBOADwAKwAcAA8ABwADAAEAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/7//b/9f/1//T/8f/r/9//0//L/87/zP+//6//vP/O/8P/tP+w/7X/uv/G/8//z//S/9D/uv+w/7b/vv/K/8r/0P/f/+X/7P/l/9P/yP/D/77/tP+r/6L/qP+s/63/sf+o/6j/qv+s/6n/r/+w/6n/qv+y/7b/u//L/8j/0P/U/8//zP/H/67/qP+i/5v/wv/p//f/CAAHAAQAAQD9//3//v8AAP///v/+//7//v///wEAAQAAAP//AQACAAMAAwACAAIAAgACAAEAAAABAAEAAQABAAAA+v/0//H/8v/z//f//v8IABQAGgAeAB4AHAAYABoAEgAcABgA5P/e//P/6//u/+j/3//c/9//2P/O/8L/wv/B/7//vP/E/9H/3//i/93/yv/E/77/yv/d/9f/2P/M/8z/y//L/+3/9P/4//n/8//x//P/2P/f/+r/9/8JABsAKQA2AEIATABXAGEAZQBrAHYAggCPAJoAoQCjAKMAoACfAKMAoQCXAIoAggB8AG8AYABRAEIAMwAlABsAEQAHAP7/+/9YAFsAXQBjAGwAcwB6AH4AfQB6AHgAcgBuAHUAgQCHAIkAiACJAI4AkgCVAJcAlACRAIwAhwCDAH4AdwBsAF0ATQA7ACkAGgAPAAcAAwABAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//3/+v/2//X/9f/1//T/7v/i/9X/y//M/8v/wf+2/8P/1P/G/7X/r/++/8T/y//O/9H/0//V/8n/uv+5/77/wv/H/8v/1//k/+H/0P+9/7L/rv+w/6j/sf+o/6L/pf+e/5z/n/+g/6H/o/+l/6T/o/+j/6T/sf+r/6z/tf++/8n/zf/M/8T/t/+k/6L/ov+R/6f/uP/O/+n/9f/9//7/+v/5//z//f/+//7//v/+//7//v////7//v/+////AQADAAUABQAFAAQABAADAAIAAQACAAEAAQD///v/9v/y//L/8v/1//3/BAAOABUAGAAdAB8AGQAbABYAAQD7/+L/1f/j/+X/5v/l/9v/1f/T/83/xv/B/77/vf+5/8H/vP/D/8r/zP/V/9P/vf/B/9T/3f/V/9D/0P/P/83/zv/o/+v/5P/b/9z/3//i/8j/zv/Y/+b/+v8RACgAOwBHAFAAWgBfAGQAbAB1AHsAhgCTAJ4ApAClAKIAogCpAKsAogCVAIwAhAB1AGYAWQBJADkALQAjABkADwAHAAAAZABpAGsAbwB0AHkAfQCAAIAAfgB6AHQAcgB5AIQAiwCOAI0AjgCVAJkAmgCaAJYAkQCKAIEAfAB5AHUAawBaAEgAOAAnABkADwAIAAMAAQAAAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/9//n/9//1//X/9f/0/+7/4//U/8z/zv/N/8f/v//L/9j/zf+4/63/uf/I/83/y//M/8//0v/K/73/uv++/7z/wf/G/8v/1P/Q/8X/uf+v/6f/rf+w/67/q/+o/6T/nP+V/5f/mP+d/5v/pP+l/6r/qP+q/6f/of+e/5z/n/+k/6H/nv+w/63/rv+m/6P/l/+e/6z/s//D/87/3v/o//L/+P/6//v/+f/5//r/+//7//z//f/+//7//v8AAAQABwAJAAgABgAGAAUABAADAAIAAgACAAIAAAD9//v/+v/5//n/+v/+/wQADAASABsAHQAYABMAFgAHAAAA/v/j/8v/x//g/+D/3P/U/87/zf/H/7f/sv+t/7L/r/+r/67/rf+6/8L/xv/E/77/uf/E/9P/0//O/87/z//P/8//0P/g/9P/zP/L/83/z/++/8H/yP/T/+X//f8YADQASABSAFkAXABgAGkAcQB1AH0AiQCVAJ4AoQChAKUArACwAKoAngCTAIoAfABuAGEAUQBDADkALwAiABgAEQAJAHMAegB8AH4AfwB+AHwAfAB+AHsAdwB0AHcAgACKAI8AkgCSAJQAmQCdAJ4AnQCaAJcAkACIAIEAewB1AGsAWQBGADYAJwAaABAACQAEAAEAAAAAAAAA/v/+//7//v/+//7//v/+///////+//7//v/+//7//v/+//7//v/+//7//v/+//7//f/8//n/9//1//b/8//r/+D/0v/M/8r/zf/Q/8z/2P/f/9P/uv+m/7j/zf/U/8//xv/L/87/zP/F/7v/uv+4/7z/u/+8/7z/uv+1/7X/sP+v/7D/sP+s/6r/qf+l/5//mP+a/53/nP+Z/5X/mf+f/6H/p/+k/6L/pP+p/6z/qP+l/6D/n/+g/5//m/+m/6H/pv+s/67/tP/L/9X/1f/f/+7/9f/8//n/+P/4//r/+v/8//7//////wEABwAKAA0AEAAQAA8ADQAQABEAEAAMAAkABQACAAAA/f/7//v//P/8//7//v8EAAoAEQATABEA/v8AAAQA///6/+3/zv/D/8D/wf/N/8v/xv/C/7v/tP+1/6z/r/+r/6f/p/+a/5b/ov+n/6r/sf+z/7j/wf/E/8j/xv/I/8v/zv/S/9L/zf/A/7n/t/+1/7b/rP+0/77/xP/Q/+T//v8eAD4AUQBXAFsAXgBkAGoAbwB1AH4AiQCTAJsAogCpALEAtACvAKUAmQCQAIUAeABqAFoATwBGADoALAAjABwAFQCEAIoAigCJAIcAggB7AHgAeAB2AHIAcgB6AIQAjgCUAJYAlgCWAJcAmQCbAJwAnACbAJcAkQCLAIMAegBtAFoARgA2ACgAGwARAAoABAABAAAAAAAAAP7//v/+//7//v/+//7/AAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/7//P/8P/1//D/5//c/83/y//M/9P/1//b/9//3f/Y/8T/sf/A/8v/2v/T/8v/zP/N/8v/xv/B/7n/tv+5/7b/s/+q/6n/qf+t/6v/pf+e/53/nP+c/5v/mv+Y/5f/m/+d/5//nP+Z/5f/lv+T/5X/nf+g/6L/pv+j/5//nv+b/53/oP+h/6H/o/+g/57/oP+e/5v/u//M/87/1f/d/+T/8f/6//7/AAAEAAUABAAGAAgACQAIAA4AEQAUABUAFAAVABUAGgAcABsAGAASAAwACgAGAAMAAQD+//z/+v/8//3/AwAEAAcABgD6//z/AAD8//f/7f/c/8j/v//B/6z/q/+4/7n/tv+y/6v/qf+i/6D/oP+e/5//mP+c/53/n/+g/6L/o/+l/6b/qf+r/7P/uf/B/8r/z//P/83/v/+v/63/rP+u/5v/of+r/73/wf/N/+H/AAAmAEkAVgBaAF0AYgBmAGgAbQB1AIAAjACYAKMArQC0ALYAsgCrAKEAlwCOAIMAdABmAFsAUQBFADgAMAApACIAlQCXAJMAjQCIAIIAeQBzAHAAbwBuAHAAeQCDAI0AlgCcAJwAmgCXAJcAmACZAJkAmQCYAJYAkQCLAIAAcQBcAEcANgAoABwAEgALAAUAAQAAAAAAAAD+//7//v/+//7//v///wAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAA/f/z//H/8//o/97/1v/O/8//0v/a/97/4f/c/9r/2P/N/7n/u//K/9X/1v/P/8n/yP/F/8T/xv/E/7X/rP+o/6f/qP+l/5//nv+f/53/ov+c/5f/lv+Y/5f/lf+W/5j/mf+b/6H/oP+Z/5n/mv+U/6L/pf+l/6f/pf+i/5//n/+f/5z/nf+e/57/of+o/6n/rP+r/6b/ov+h/6T/qv+x/7n/xf/T/wYADwAQAAwADAAMAAwADAANAA0ADwAQABMAGwAgAB4AHwAeABsAFwAXABMADAAJAAUA/v/3//P/7//y//r/9P/w//b/7//v/+7/4//c/9v/0f/I/7z/s/+z/6r/rv+t/6j/pf+i/57/m/+c/57/nf+b/5j/lf+T/5P/lf+W/5f/mP+Y/57/oP+k/6X/sP/C/8n/yv/G/7z/p/+h/6P/qP+P/5P/mv+k/7H/vv/K/+L/BgAyAFEAWABdAGIAZABkAGoAdAB+AIsAmQCkAKwAsgC0ALMAsACmAJsAkwCJAHwAbwBkAFsAUABGAD4ANgAvAKEAoQCbAJAAiACEAHsAcQBsAGwAbgBxAHkAgQCKAJUAnACeAJ0AmgCXAJUAlQCUAJYAlwCXAJUAjgCBAHEAXABHADUAKAAdABMACwAFAAEAAAAAAAAA/v/+//7//v/+//7/AAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8BAAAA+f/4//L/4v/Y/9f/0v/R/9X/3P/b/9r/1P/T/8//0f/A/7X/uv/G/8v/yP/P/8j/wf/C/77/vP+x/6X/m/+d/6j/oP+X/5b/kv+b/6H/nv+a/5r/n/+f/57/nP+d/5v/nP+b/57/pf+o/6//sv+z/6//sf+x/6//r/+z/7X/s/+t/6n/o/+d/5//n/+k/6b/qf+q/6f/of+g/6b/rP+w/7v/uP/P/+D/4//i/+H/4v/g/9v/3v/m/+n/6f/v//n////7//z/+v/4//j/9v/0/+7/6//s/+7/6v/n/+X/6//y//P/8//p/9//0v/Q/9L/1v/Y/8b/tf+p/6T/ov+p/6j/pP+h/6X/p/+l/6T/pP+o/6f/pf+k/6T/of+f/53/m/+e/53/n/+k/6T/pP+l/6b/qf+3/7z/vP+2/6T/oP+j/6z/iP+K/47/lf+e/6v/vf/K/+f/EwA+AFYAXABhAGMAYwBrAHcAgwCPAJsApgCsALEAtAC1ALQAqQCcAJUAjACBAHcAbgBlAF0AVQBNAEQAPQCkAKUAogCYAI0AiQCBAHcAcQBwAHAAcwB6AIEAhwCPAJUAlwCZAJcAkgCQAJAAkQCUAJYAmACWAIwAfABsAFoARgA2ACoAHwAVAAwABgACAAAAAAAAAP7//v/+//7//v/+/wAA//////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AwAGAAIA/P/r/97/1//X/9T/0f/X/9r/1f/P/87/yv/N/9D/xP+5/7T/tf+y/8b/0P/C/7f/t/+2/7b/q/+k/53/mP+h/57/of+W/5H/mf+j/6T/pP+n/6n/rf+v/6n/oP+c/5X/mf+d/6b/rP+3/8P/vf+5/73/wf+7/7X/tf+1/7P/sP+x/6//rP+p/6T/o/+h/5//nv+e/5z/nf+b/6D/nP+i/6X/r/++/8D/vv/D/8r/z//O/9D/0f/W/9z/5v/x//b/9v/5//n/+f/5//n/8v/o/+L/6//v/+7/6//t/+v/7f/r/+X/2f/L/8H/uv+//8b/w/+0/6T/ov+j/6D/pv+o/6v/rP+u/67/q/+t/7H/sv+y/67/q/+p/6j/p/+m/6f/qP+o/6f/pf+h/6T/qf+o/63/rP+v/6//rf+q/6b/q/+x/4f/h/+I/4v/kf+a/6j/vf/O//T/IwBLAFsAXwBhAGMAbQB7AIkAlACfAKkAsQC1ALkAugC1AKoAngCWAI4AhQB9AHYAbQBmAGAAVgBNAEkAoQCkAKYAoACWAJAAjACDAHsAdQBwAHEAeQB/AIQAiwCQAJEAkgCRAIwAjACQAJMAlQCWAJgAlACHAHYAaQBZAEcAOQAsAB8AFQANAAcAAgAAAAAAAAD+//7//v/+//7//v8AAP/////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wMAAwACAPf/6f/c/9X/0//R/87/1P/W/9P/z//N/83/0f/S/8z/x//A/7v/uf/B/8r/wP+x/7L/t/+1/6z/qP+j/5v/ov+o/67/pP+b/6D/pP+i/6L/rf+0/7D/tP+v/6n/nf+Y/5X/pP+r/7H/uf/F/8v/x//O/87/y//F/8T/xf/F/8f/v/+6/7b/sf+v/6z/p/+n/6P/nP+U/4//kv+b/5X/l/+W/5P/lv+Y/6H/pv+0/7f/uv/E/8X/xv++/8b/0f/V/9r/3f/h/+P/6P/q/+L/2P/T/9T/2v/j/+b/3f/b/9n/0v/I/73/t/+w/6r/pf+i/6D/nP+e/6f/qf+l/6j/r/+x/7D/sv+z/6//sv+1/7X/uP+2/6//qv+q/6j/qP+o/6r/r/+v/63/p/+o/6n/pv+u/6r/r/+y/7X/tP+y/7L/s/+L/4n/iP+H/4n/j/+Z/6n/v//Y/wUANwBaAGEAYwBnAG8AdwCDAJEAnQCoALEAtwC9AL0AtgCrAKEAmgCTAIoAgAB3AG8AagBlAFsAUgBRAKIAowClAKIAnACYAJUAjgCEAHkAbwBsAHEAeAB+AIQAigCMAIoAiQCJAI0AlACXAJgAlwCWAJEAhAB0AGgAWgBKADsALQAgABYADgAHAAIAAAAAAAAA/v/+//7//v/+//7/AAD////////+//7//v/+//7//v/+//7//v/+//7//v/+////AQAAAP7/9v/t/+X/3P/U/9L/zv/L/9H/0//P/9D/0v/Q/9b/1v/Q/8b/xP+7/7n/wP+2/7P/sP+2/7b/r/+q/7H/q/+i/5//rP+z/6b/m/+a/6D/qP+s/7v/uv+z/7//w/+7/7X/tf+u/7X/s/+u/77/zv/Q/9P/0v/L/8f/yv/H/8v/zv/M/8r/yv/L/8n/vP+x/6z/r/+w/6v/pf+g/5j/k/+Q/5P/l/+V/5T/kv+Q/5X/n/+k/6j/s/+4/77/uv+7/7n/wf/D/8X/yf/M/9P/1f/U/83/wv/E/8X/y//R/87/yv+//6v/pv+m/6L/mv+b/5f/lv+X/5n/oP+u/7P/sP+s/6v/q/+u/7j/vf+//8T/wf/B/8P/xP/C/77/vP+5/7j/uf++/8L/wP+7/6//qP+k/6D/oP+n/6z/sP+4/8X/xf+8/7f/lv+R/4z/iP+H/4j/jv+b/67/w//m/xsATgBjAGQAZgBpAGwAdACDAJMAoQCqALMAvwDDAL0AsgCoAKAAmQCPAIMAeABwAG4AagBgAFgAWACkAKIAoQCgAJwAmgCVAI8AhQB4AGsAZABnAHAAeAB/AIUAiQCIAIYAhwCOAJcAnQCeAJwAlgCOAIMAdgBoAFkATAA+AC8AIQAXAA8ABwACAAAAAAAAAP///v/+//7//v/+/wAA/////////v/+//7//v/+//7//v/+//j/9//5//f/+P/7//7/+P/r/+n/6f/o/9v/1f/W/8//zf/U/9T/0P/R/9H/1f/W/9L/zf/K/8X/wP++/7j/rf+s/7D/tv+x/6n/pf+s/6X/m/+g/6P/o/+Z/5X/o/+z/7z/uP+7/7r/wv/L/8f/vf+2/7n/s/+t/7j/xf/Z/9n/1v/V/9r/4v/W/9D/zP/H/8X/xP/L/83/y//M/8j/yf/B/7r/tP+y/7X/sf+n/5n/j/+P/5T/mP+X/5b/lf+V/5X/lv+b/6j/rP+s/67/sv+i/7P/tv+3/7n/u//D/8P/w//B/7r/v//F/8X/xf/G/8H/sP+X/5b/mP+a/5v/m/+e/5//nv+e/6H/q/+z/7T/rv+v/67/t//A/8X/yv/T/9X/1f/T/9D/zf/L/8n/yP/H/8T/xv/J/8n/yv/C/7D/rP+o/6T/nv+l/67/wP/Q/9b/x/+6/6f/n/+V/4z/h/+H/4n/kP+f/7b/zv/9/zcAXABdAF4AXgBfAGcAdgCIAJgAoQCpALgAxgDHALsArgClAJ0AkQCCAHYAcgByAG8AZgBgAGEApACgAKAAoACeAJoAkwCJAH4AcQBiAFsAYQBuAHkAfwCFAIoAiwCHAIUAjACYAKEApQCkAJoAjQCDAHcAZgBXAEwAQAAxACIAFwAPAAgAAgAAAAAAAAD///7//v/+//7//v8AAP////////7//v/+//7//v/+//7/9f/t/+z/7v/t/+//8P/x/+n/5//l/+P/4f/V/9H/3v/Y/9T/1v/Y/9T/0P/S/9b/0//O/8z/0//K/8P/w/+x/7T/r/+y/7X/rf+g/6D/n/+b/5b/mv+Y/43/lf+w/6v/s/+1/7n/vP+8/8X/z//N/9D/yf+4/7n/qv+9/87/5//t/+7/8P/w/+//6f/h/9v/2f/T/9D/z//N/8z/yf/D/8P/yv/I/73/wv+3/7X/s/+q/6L/l/+W/53/nP+a/5r/m/+c/5z/nf+c/5v/nP+d/6T/oP+y/7T/tP+3/7z/wv/D/8T/xf+8/8D/wv++/7r/uP+t/6L/nf+d/6D/of+m/6n/qv+o/6H/of+e/6H/qf+x/7j/wv+1/7v/vv/P/9j/3P/g/+L/4P/d/9r/1//Z/9n/1v/T/9L/0P/M/8z/x/+7/7j/rf+p/6T/oP+t/7//zf/O/wAAAgC9/7T/pP+V/4v/h/+H/4r/lf+n/7//4f8aAFAAUQBSAFIAVABcAGsAfACLAJMAmwCqAL0AyADEALcAqwCgAJEAgQB0AHMAdgB2AHEAawBsAKIAogClAKgApgCfAJMAhAB3AGoAXQBaAGIAcAB8AIIAiACLAIkAhgCGAI4AmQChAKkAqwCiAJQAhgB3AGQAVQBMAEEAMgAkABkAEAAIAAIAAAAAAAAAAAD+//7//v/+//7///8AAAAAAAD+//7//v/+//7//v/+//H/6v/o/+n/6f/p/+n/5v/k/+b/5f/d/9j/zP/M/97/2f/a/9f/2v/Z/9b/1v/Z/9H/0f/S/9P/0P/G/8T/wv+9/7f/uP+x/6v/m/+a/4z/jf+R/5f/lP+Q/6H/sP+p/6z/rv+5/7r/vv/G/9H/zv/T/9j/vv+0/63/r//V/+X/6v/w//j/9//0//H/7v/q/+v/7P/n/+P/4v/g/93/0v/J/8r/0P/P/9L/zP/G/7v/r/+u/6z/ov+f/57/n/+g/6H/ov+j/6T/of+f/57/nP+d/57/qv+2/7f/tf+6/7//u/+9/7z/uv+5/7b/rf+n/6H/oP+i/6b/pv+m/6T/p/+u/7D/qf+l/6X/qP+m/6X/r/+//8v/xv/G/8v/1//h/+X/6P/y//X/8f/r/+X/6P/m/+P/3//c/9n/1P/O/8f/xP/A/77/qv+r/6H/p/+z/8j/zP/7/wAAyv/D/73/ov+S/4n/h/+I/47/nP+y/8z//v87AEIAQgBDAEYATQBYAGgAdwCBAIsAmwCvAMMAywDCALMApQCWAIUAeAB3AH0AgAB/AHsAfACkAKcArQCvAKsAoQCUAIQAdABoAGAAYQBnAHMAfgCGAI0AjQCHAIQAiACRAJkAngCkAKoApgCZAIgAdwBjAFQATABBADQAJwAbABEACQACAAAAAAAAAAAA/v/+//7//v/+////AAAAAAAA/v/+//7//v/+//7//P/y/+v/6v/o/+n/5//l/9//4f/n/+f/3P/U/8f/w//T/9X/1v/a/9z/3f/a/9j/0//R/9P/1f/S/8n/x//G/8n/wP+3/7b/sf+m/5v/lf+D/4T/kP+Z/5b/mP+d/6X/rv+r/6//tv+w/7z/y//Y/9b/0f/P/8v/yf+8/7P/z//k//X/AgAGAP//+P/0//T/8v/y//L/8f/u/+j/4v/h/+H/4f/g/9r/0//Y/9b/yP/O/8//x/+7/7P/qP+d/6T/pv+n/6f/qf+n/6X/o/+i/6L/ov+h/6D/pP+g/5//pv+z/7f/t/+5/7H/sf+v/6z/pv+h/6H/oP+h/6j/qv+r/6z/sP+1/7D/o/+i/6b/pv+g/5//rv/B/8X/yv/V/+X/7v/x//b//P/7//b/9P/0//T/8f/v/+7/6f/i/9z/1P/Q/8z/yv/M/73/uP+r/5z/p//B/87/9P8CAN//0//E/7T/nv+P/4j/h/+K/5T/pv/A/+b/IgAwADAAMgA1ADgAPwBMAF4AbgB7AIsAoQC6AMsAyQC6AK0AoACPAIIAgQCIAI0AjQCLAIwAqACsALMAtACuAKUAmgCJAHYAagBnAGgAbQB1AIAAiwCVAJUAjACIAIsAkACVAJgAmwCiAKMAmQCKAHkAZwBXAE0AQgA1ACgAHQATAAkAAgAAAAAAAAAAAP7//v/+//7//v///wAAAAAAAAAA///+//7//v/+//z/9v/w/+3/6v/q/+j/4P/W/97/5f/k/97/0//J/8b/y//Q/8//1//V/9b/1P/S/8z/zf/S/9X/zP/J/8z/xP/H/77/sv+y/7D/of+b/5b/hf+A/5X/of+f/5z/nP+n/67/pf+1/7j/tP+9/87/0//Z/9//2P/S/8//vv+0/8j/3f/3//z/+v/7//f/9P/3//b/9//2//P/8f/s/+v/7P/q/+f/5f/i/+D/3//c/9D/zv/N/8z/xf+3/6z/nf+e/6T/nf+b/6H/ov+j/6b/pv+m/6b/pv+m/6X/pP+i/6f/q/+t/6//sf+x/7H/sP+q/5//m/+b/5z/n/+m/6//sf+u/6//sP+m/5//pf+h/5z/kf+V/6r/uv/E/+L/7f/0//n/+//9////AAAAAAAA///+//v/+f/6//n/8v/q/9//1f/N/8v/0//N/7r/nv9//5P/s//e//j/AwD1/+j/1P/B/63/mf+N/4f/iP+O/53/tf/S/woAIAAgACIAIwAkACcAMQBDAFYAZwB6AJQAsgDJAM0AwgC3AKsAmgCPAJAAmACcAJoAlgCVALIAtAC4ALcAsQCqAKEAkgB/AHIAbwBxAHUAewCFAJAAmgCaAJMAjwCQAJIAkwCTAJMAmQCeAJgAiwB9AGwAXABQAEQANQAoAB0AEwAJAAIAAAAAAAAAAAD+//7//v/+//7/AAD///7//////////v8AAAAA//8BAP///f/x//D/7v/m/9f/0f/a/+D/3v/a/9H/zP/L/8//0P/N/9f/0v/S/9L/0P/M/8z/0v/R/8v/z//U/8v/yf+6/67/sf+m/5f/m/+c/47/k/+c/6P/p/+k/6T/sv+f/6P/uP+t/7D/wP/Y/9j/3P/g/+H/zf/K/8T/t//D/9j/8f/6//j/9f/y//H/8v/y//P/9v/4//n/8v/w//H/7//t/+v/6v/n/+P/4P/g/9j/1f/V/8//yf+3/6P/n/+W/43/lP+f/5P/kv+Y/53/nv+i/6L/of+i/6L/ov+l/6b/p/+r/63/rf+s/6n/ov+X/5L/lv+c/6H/qP+w/7b/tf+5/7P/pv+e/6b/oP+Q/5z/s//D/87/2v/r//b/+v8BAAMABQAEAAUABgAJAAoABwAAAAEAAAD+//z/8v/p/+f/4P/c/9v/2//F/7D/kf+Y/8D/5/8CAAIAAQD5/+j/0P++/6X/lP+K/4f/i/+W/6r/xP/z/xEAEQAQABAAEAASABsAKwA+AFEAaQCKAKwAxgDQAMkAwAC2AKkAoACjAKoArACnAKAAmgC8ALwAuwC4ALIAqwCkAJoAiwCAAHwAgQCHAIwAkgCZAJ4AnACWAJIAkwCTAJIAjwCOAJIAlwCVAIsAfwBwAGEAUwBFADYAKAAeABMACQACAAAAAAAAAAAA/v/+//7//v/+/////v/9//3///////7/AwADAAQABgAJAAMA9f/y//D/3//U/9D/1//a/9X/0v/Q/8//0f/S/9D/zf/P/87/0P/N/87/z//Q/9D/zv/J/8//1P/S/9H/uf+1/7P/nP+T/57/m/+H/5b/pP+l/6n/nP+e/7H/p/+r/7D/rv+z/8j/5f/g/9z/3f/g/9r/zf/K/7z/u//Q/+z//P/+//j/8//y//L/8v/0//f/+//8//z//P/6//j/8v/u/+//7//r/+T/4v/i/+H/4//d/9r/yv+w/6n/qP+r/7j/t/+k/5X/lv+a/6H/ov+l/6f/o/+Z/5n/nP+e/6D/pP+l/6X/pv+o/6X/n/+b/57/o/+k/6r/tf/B/8r/yv+z/6D/nP+d/5v/pv+q/7j/wv/L/9v/5//x//f/AQAEAAYABwAJAA4ADwASAAYA/v/8//7//f/6/+//6f/q/+v/5v/g/8//z/+5/6D/j/+7/+j/AQAAAAIABAD7/+X/yf+0/5z/jv+H/4j/kP+h/73/3v8AAP3/+//6//r//v8HABcAKgA/AFoAgACkAMAA0ADOAMYAwQC6ALQAtgC6ALsAtACqAKMAvQC9ALsAtwC0AK8AqQCkAJwAkwCRAJcAnAChAKIAowCjAJ4AlgCSAJIAkgCSAI8AjACNAJIAkgCMAIEAdABnAFgASAA4ACsAHwAUAAkAAgAAAAAAAAAAAP///v/+//7//v////7//v/+/////v///wQABgAIAAkACwAJAPv/8//r/93/0v/R/9X/1P/T/9D/0f/S/9T/0v/M/8z/0v/Q/8v/yf/P/9H/zv/O/8r/zf/Q/8//0v/R/7r/uf+0/5b/lv+b/5H/kP+a/6X/n/+j/5r/pP+x/7T/sf+p/7P/wP/T/+r/6f/j/+D/4P/b/9b/x//A/7z/0//n//n/AgACAP3/+v/5//n/+v/6//r/+v/6//r/+v/6//n/+f/x/+3/7P/o/+D/2//a/9r/2//Z/9H/wf+s/6n/tP/H/77/tf+p/6D/oP+g/5v/of+k/6L/nv+h/6f/p/+p/6n/nP+c/57/m/+c/5z/mv+b/6D/pP+p/63/vf/O/9n/1f+z/63/r/+s/7L/uP+//8b/zv/h/+v/7//0//r/AAAAAAIABgAIAAgACQAAAP3//v8CAAMA+//v/+v/6f/r/+v/4//M/8z/uv+Y/47/p//f//X/AAACAAkACAD3/9r/wP+n/5P/if+H/4z/mf+v/8v/6//m/+P/4f/k/+r/9f8EABcAKwBIAG8AlgC0AMkAzwDNAMsAyADFAMUAxgDEAL0AswCsALkAugC3ALUAtQC1ALQAsgCtAKUApQCqAK4AsACxAK0AqQChAJgAkgCOAIwAjgCNAIoAjACQAJEAjACDAHkAbQBdAEwAPAAuACEAFAAJAAIAAAAAAAAAAAAAAP7//v/+//7//v//////////////AAAEAAgACgAMAA0ACgABAPL/6P/f/9L/1f/U/9L/zv/M/8z/zP/Q/9H/y//M/9T/z//N/8j/0v/V/8//zv/P/8//0P/K/8r/yP+8/77/uP+R/5z/jv+G/5T/of+k/6D/oP+f/6T/tP+4/6z/uv+7/8r/4//u//H/7P/k/97/1f/U/83/xP+//8r/3v/0//3/AAD///z//P/8//v/+//7//v/+//7//v/+//7//v/+//y/+3/6f/l/+D/2v/d/9z/3f/b/8r/pP+e/6v/zP/E/8P/w/+2/7L/rf+j/5z/m/+b/5z/of+h/6L/of+h/53/nP+b/5r/mf+a/5r/nv+m/6r/q/+t/7//1f/V/8v/rv+n/63/uP/G/8n/zf/S/9v/6v/v//D/8v/4//7//v///wQABwAKAAwABQAAAAAAAQAJAP3/9P/z/+//6//x//P/1//D/7//qv+d/63/3f/y/wAAAgAJAA8ABQDq/8r/sv+a/4z/h/+J/5P/pf+//9f/0v/P/87/0v/a/+X/8v8CABYAMwBbAIMApAC9AMkA0ADUANMA0QDPAM4AygDCALgAsgC3ALQAsQCyALUAuQC8ALwAuACxALIAtwC4ALoAuwC3ALAApgCbAJMAiwCFAIUAhQCFAIgAjACMAIgAggB8AHAAYABPAD8AMAAhABQACQACAAAAAAAAAAAAAAD+//7//v/+/wAAAAABAAAAAAAAAAAABwAMAA8ADwAOAAwAAQDw/+L/2v/T/9T/0//R/8z/yP/K/83/z//P/8z/0P/R/8v/y//I/9P/1P/Q/8//zv/Q/9H/zP+//7T/vf/A/7L/l/+d/4X/h/+T/5z/o/+i/57/ov+p/7n/sP+u/8H/y//c/+z/9P/1//D/4//h/9b/0v/U/8z/v/+//97/9P///wAAAAAAAP////////7//v/+//7//v/+//7//v/9//3/+//y/+r/6P/k/97/3f/i/+H/4f/X/8P/vP/A/8v/vv+7/8X/xP/J/8T/tP+k/53/mf+a/53/m/+c/6D/nv+Z/5b/kf+T/5X/lP+W/5j/nP+l/6b/qP+2/8T/zv/T/77/v//F/9D/1//d/9r/3P/n//D/8P/v//L/+f/+//7///8DAAYACgAOAAwABwAEAAEAAwACAPn/9//x/+r/6f/u/+v/2//S/8T/rv+z/+H/9v8AAAIACQASAA8A+P/W/77/ov+Q/4j/h/+O/53/sv/G/8P/wv/D/8b/zf/W/+L/8f8FACIASQBxAJMAsADDAM8A2gDcANcA1QDTAM8AxgC9ALkAsQCrAKsArwC1ALsAwADCAMAAuwC6ALwAugC7AL0AugC1AKwAnwCTAIoAggB+AH4AfwCAAIEAggCBAH8AewBxAGIAUwBCADEAIQATAAkAAgAAAAAAAAAAAAAA/v/+//7//v///wIAAgAAAAAAAAADAA0AEwAWABMAEAAKAAIA7P/e/9P/zv/S/9T/0//Q/87/yv/L/8r/zv/N/8//z//J/8n/yv/U/9X/1P/U/8//0//V/8v/w/+8/7v/u/+v/6D/l/+G/4//kv+Z/6D/nP+h/6n/qP+y/6r/s//E/9b/5//x//j/+f/6/+//5P/a/9P/2f/Q/8X/w//p//z/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/9v/t/+j/6P/h/+D/5//q/+X/2P/E/77/w//M/9X/0f+6/7X/x//X/83/tv+h/57/nf+Z/5j/nv+j/6H/nf+X/5L/kf+U/5f/mf+Y/5r/n/+n/63/sv/P/9D/x//S/87/1f/h/+r/6//n/+n/7//v//D/8v/2//3//v/+//7/AQAFAAsAEAARAAkABQAAAP7/+v/7//D/7//m/+X/5v/k/+T/y//F/7X/v//m//X///8BAAgAEQAWAAMA4v/C/6n/lf+K/4f/iv+V/6f/vf+9/73/vf+//8L/yf/V/+X//f8bAEAAZQCJAKkAvwDOANsA3ADYANYA1QDSAMoAwgC/AKsApwCqAK4AtQC+AMUAxwDGAMIAvgC5ALYAtgC5ALgAtwCyAKQAlACLAIMAfAB7AHoAeAB4AHoAfAB8AHkAcABjAFYARQAyACEAEwAJAAIAAAAAAAAAAAAAAP7//v/+//7//v8BAAMAAQABAAEABAAQABYAGgAYABMACAAAAOz/3f/Q/8z/0f/U/9P/1f/K/8T/yP/O/9T/1P/O/8//zP/K/9D/0f/Q/9L/1P/S/9X/2P/Q/8j/vf+1/7f/qf+f/4v/if+R/5f/mv+Z/5f/pP+t/6b/r/+t/7z/z//k/+7/+P8CAP//+//0/+v/3//W/9b/2v/K/9n/+f8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPn/8P/n/+j/6v/l/+P/6f/q/9z/zP+7/77/xf/W/9r/1/+7/7X/y//X/83/vf+k/57/m/+W/5z/of+n/6X/oP+b/53/mv+f/6L/pv+l/5z/n/+r/7L/zv/E/7//1P/M/9z/6v/2//L/7v/v/+//8P/0//b//P/+//7//v/+//7/AwALABIAFgAOAAUAAAD8//j/8v/r/+f/6//l/+L/3v/a/8//yv+7/8j/5//z//z///8FAAsAEAALAOv/yP+w/5r/jf+H/4j/j/+d/6//rv+v/7H/tP+9/8D/yv/e//r/HABBAGcAjACqAL8AzgDZANkA1gDWANcA0wDLAMUAxgCmAKYAqQCtALMAuwDDAMcAxgDCALoAtACyALUAuQC6ALsAtwCnAJUAigCCAHwAegB4AHQAcwB2AHgAeQB3AG4AYgBUAEMAMQAhABMACQACAAAAAAAAAAAAAAD///7//v/+////AQACAAMAAQAAAAIADgAUABoAGwAWAAoAAADt/97/0P/L/9L/1f/X/9P/y//I/8j/0f/W/9X/zv/O/8v/zf/S/87/y//P/9H/0P/T/83/1f/L/7r/r/+z/6z/ov+H/4j/kv+V/5j/mP+a/6b/nP+k/6j/qv+5/9j/7f/2//7/DQAJAP//8v/u/+f/3P/U/9X/0f/j/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//X/7v/t/+//6//n/+f/5//n/9X/yP/C/8P/zv/c/+X/0//B/7r/vf++/8b/tv+k/53/kf+P/5b/pv+u/7H/uv+8/7b/qf+p/6b/qP+i/57/pf+v/8j/uf+//87/zf/d/+///f/3//H/7//v//D/9f/9//7//v/+//7//v/+/wIACwATABgAEgAGAP7/+v/3/+//6v/l/+j/5//h/9z/1f/N/8D/wv/K/93/8f/8////AgAFAAcABQDy/8//tv+f/5D/iP+H/4v/lv+l/6T/pf+n/6v/sf+9/8T/2f/6/yEASQByAJcAsgDDAMwA0gDUANUA1wDXANIAywDIAMsAogChAKMApwCsALMAuAC8AL0AuQCyAK4AsgC4ALwAvgC+ALYApQCTAIYAfgB5AHgAdABvAG8AcgBzAHQAcgBqAF0ATgA/ADAAIQAUAAoAAwAAAAAAAAAAAAAA///+//7//v///wAAAgAEAAIAAAACAAwAEQAVABoAFgALAP//7v/W/8z/yv/Q/9P/0f/O/8z/zf/L/9H/1P/T/87/zv/P/87/0P/N/8r/y//R/9D/yf/G/9X/yf+8/67/sP+s/6H/hv+H/47/jv+Q/5j/nv+b/5f/pv+r/7D/vf/X//L/+f8FABAADQAEAPP/6//g/9v/0P/N/9D/5P/8/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//f/4//T/8f/w//D/6f/q/+j/5P/b/8j/yf/E/9H/2P/m/+f/zv/E/8n/wP+2/6//pv+i/53/l/+X/53/sv+t/7f/zf+9/63/oP+i/6L/mv+b/6j/tf+2/77/xv/S/9H/4v/1//7/9//x/+//7//y//b//v/+//7//v/+//7//v8AAAoAEgAXABUABgD9//n/9v/z/+v/5v/k/+T/3//h/9n/zv/H/8P/zf/U/+7//P/9///////+//n/7v/W/77/pP+T/4r/h/+J/5D/nf+c/53/oP+l/6v/tP/B/9b/+v8lAFEAfACfALgAxQDIAMkAygDOANMA1ADQAMsAygDNAJ0AmgCZAJwAogCmAKgAqwCtAKwAqgCoAK4AtwC7AL0AuwCyAKMAkgCDAHkAdQByAGwAZgBmAGkAagBqAGcAXwBTAEcAOwAvACEAFQAKAAMAAAAAAAAAAAAAAP7//v/+//7///8AAAIAAwAEAAEAAQAKAA4AEQAVABIACQD+/+j/1P/J/8v/0f/S/8//yv/O/87/zP/P/9H/0P/L/87/0v/Q/9T/z//N/8v/zv/N/8r/xf/L/8v/wP+y/7P/qP+d/43/iP+P/5D/kf+e/6b/m/+g/6r/rP+4/8n/1P/r//7/CQAKAAwAAwD1/+3/4f/W/9H/1P/Y/+j/+/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///8//r/+f/1//L/8v/0/+//6v/q/+n/5f/J/8f/xv/J/9j/4v/x/+j/1f/P/9P/yv/A/7P/p/+g/53/n/+s/8X/1//Z/9P/vv+l/6H/p/+b/4n/k/+s/6r/uP/G/9n/4f/f//L/+//+//n/8//w//H/9P/7//7//v/+//7//v/+//7/AAAJABEAFQAVAAoA/v/5//f/9P/v/+b/4f/i/+D/5v/h/9L/x//D/87/2v/m//z/+//6//j/9f/t/+L/1f/B/6n/l/+M/4f/h/+M/5b/lv+X/5v/oP+o/7H/v//V//v/KQBVAH4AogC8AMgAxwDDAMAAwwDLAM8AzgDKAMsAzQCYAJIAjwCQAJMAlgCVAJcAnACgAKMAoQCmALAAtQC3ALMAqwCfAJAAgQB2AG8AaQBhAFsAWgBcAF0AXABaAFUATQBCADgALgAiABUACgADAAAAAAAAAAAAAAD+//7//v///wAAAQABAAIABAADAAIACQALAAwADQAMAAAA9v/r/9n/zP/N/9X/1v/Q/8v/zf/N/8z/zf/Q/9D/0f/T/9H/0f/T/9H/0f/N/8//zP/I/7//wf/G/8H/tP+t/6H/kP+N/43/k/+X/5r/pv+s/5r/r/+0/7j/wP/F/9L/5v/7/wwACAADAPz/+P/z/+P/1//R/9z/5//u//v/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/+//6//r/9//0//T/9//x/+3/6//r/+f/0P/D/8z/zP/d/9//8v/w/+n/2v/W/9n/zP/C/7L/o/+d/6L/uv/U/+v/5f/Z/8f/tv+t/7j/sP+R/47/pf+y/8b/zv/j/+f/8f/6//7//v/9//f/9P/1//n//v/+//7//v/+//7//v/+////BgAMABEAEgALAP7/9//1//P/8//o/+L/4P/i/+n/5//X/9T/xv/S/9r/7//8//j/9f/x/+v/4//Y/8v/wf+v/5v/jv+I/4f/iv+R/5H/lP+Y/57/pf+w/7//1P/7/ykAVAB8AKIAwADMAMkAxAC/AL8AxgDMAMwAyADHAMoAkgCLAIUAgQCAAIIAhgCLAJAAlQCZAJoAnwCnAK0ArwCrAKMAmQCKAHwAbwBkAFsAVQBRAFIAVQBWAFUAVQBUAE8ARAA4AC4AIgAVAAoAAwAAAAAAAAAAAAAA/v/+//7///8AAAEAAQACAAIAAwACAAcACAAHAAcABgD6//T/7P/e/9T/1v/a/9n/1v/R/83/zf/L/8v/zv/P/9P/0//Q/9D/0f/S/9D/yP/K/8b/0P/G/8L/wP+9/7L/ov+Y/5b/k/+Q/5T/nf+k/6v/rP+p/7b/tf+2/73/xP/Q/+X/+P8IAAUA/f/2//H/8P/m/93/1f/e/+3/8v///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///z/+v/6//r/9v/0//f/9P/w/+r/6f/p/9v/zv/Y/9P/3v/l//f/9v/v/+f/2//X/8//xv+0/6X/of+p/8H/3P/y//j/6f/d/9f/z//S/8n/o/+b/6f/sv/D/8f/2f/0//f//P/+//7//v/+//z//f/+//7//v/+//7//v/+//7//v/+/wMACAAMAA4ACwD9//X/8//x//D/7//m/+H/5P/r/+7/6f/d/87/0v/Z/+///P/0//D/6f/g/9j/zv/E/73/sP+g/5H/if+H/4j/jf+O/5H/lv+c/6T/rv++/9P/+v8oAFIAeQCgAL8AywDIAMQAwgDAAMQAyADHAMMAwADCAIYAgAB5AHMAcAByAHsAhACIAIkAjACRAJkAoQClAKcAogCaAJAAgABxAGQAVwBOAEkASQBNAFIAVABVAFYAVgBSAEgAOwAvACEAFAAKAAMAAAAAAAAAAAAAAP7//v/+////AQABAAEAAQABAAMAAwAFAAQAAwADAAAA+P/0/+//5P/b/9n/3P/a/9f/0//O/8n/yv/K/9H/0P/M/8//z//S/9L/0P/P/8X/xf++/8r/x//E/7//uv+x/6D/l/+a/5v/mf+Y/53/p/+r/6j/qf+t/7L/uP+8/8P/zP/j//f/BgADAPz/9f/y//H/5//k/+L/5P/s//P//f8AAAAAAAAAAAAAAAAAAAAA+//7////AAAAAAAAAAAAAAAAAAD9//v/+v/6//n/9f/2//f/9f/v/+r/6f/h/9//1v/S/9f/5//8//v/9P/w/+j/4//R/8b/uf+u/6P/rf/C/93/9P/0/+3/4v/V/+P/3//M/8P/rf+v/6r/s//F/9n/9P/2//z//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wQABwAIAAgA/f/1//H/8v/v//D/6v/i/+H/5//u/+7/5f/S/9P/2f/w//7/8f/r/+H/2P/P/8f/v/+1/6v/of+V/4v/h/+H/4v/jP+Q/5T/m/+j/67/vv/S//j/JgBQAHYAnAC6AMcAwgC+AL4AvQC8ALwAvAC8ALkAuwB1AG8AawBpAGcAagB0AIAAgwCBAIIAhwCQAJoAngCfAJkAkACGAHcAaQBcAE8ARQBAAD8ARQBMAFAAUwBVAFUAUwBKAD4ALwAhABQACgADAAAAAAAAAAAAAAD///7//v8AAAEAAQABAAEAAQACAAQAAwACAAEA///9//n/9f/z/+r/3//a/9v/3P/S/9H/zP/K/8n/yP/M/87/y//J/87/1f/T/87/zf/D/8H/vv/G/8b/wv+6/7X/sv+c/5f/l/+c/5n/m/+g/6X/pf+i/6P/qP+y/7n/vP/B/8n/3v/0/wMAAAD+//n/9//z/+f/5v/o/+X/6f/0//v/AAAAAAAAAAAAAAAAAAAAAPv/+//8/wAAAAAAAAAAAAAAAAAA///9//v/+v/6//j/9P/1//f/9P/t/+z/6//l/9j/1f/X//P/AgAAAP3/8//i/97/1//H/7z/tf+n/6z/vv/X//L/9P/w/+n/4//d/9r/2v/U/8X/wf+3/7P/yf/e//b/+v/9//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAIAAwADAPz/9P/x//L/7//v//L/5//g/+L/6f/t/+r/0//S/9v/8////+7/5v/c/9L/yf/C/73/sf+n/57/lv+O/4j/h/+J/4v/j/+V/5v/pP+w/7//0//2/yEATAByAJcAtADAALoAswCwALAAsACuALEAtwC4ALkAaABjAGMAZQBmAGkAbwB3AHoAeQB5AHwAhACOAJMAlACNAIMAewBvAGMAVgBJAD4ANwA1ADoAQQBHAE0AUQBTAFIASgA+AC8AIAAUAAoAAwAAAAAAAAAAAAAAAAD+//7/AAABAAIAAQABAAIAAwAEAAQAAAD+//z/+v/5//X/9P/u/+f/4P/d/9v/0f/O/83/zf/K/8b/vv/F/8j/xv/N/9T/1f/P/9L/y//G/8L/w//E/77/uP+0/7P/lf+S/47/lf+L/5b/nv+o/6P/p/+o/6r/sP+3/73/xv/K/93/+P8BAP7//f/8//v/9P/q/+X/6f/q/+r/9f/6/wAAAAAAAAAAAAAAAAAAAAD7//v/+/8AAAAAAAAAAAAAAAAAAAAA///8//r/+v/6//f/9P/z//T/8//t/+r/6v/i/9j/4f/y/wEAAgAFAPn/6//i/9r/wP+2/7z/sv+w/7v/0v/s//X/8v/t/+z/3//h/+X/3//N/8P/wf++/8z/8//7//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+///////+//T/8P/w/+//7//w/+v/4f/g/+b/6//q/9P/0v/b//X/AADr/+P/2f/P/8b/v/+9/63/pP+c/5T/jv+K/4f/iP+K/4//lf+d/6f/s//B/9X/9v8dAEYAbQCRAKwAtACtAKUAnwChAKYApwCsALUAuAC7AGMAYwBlAGcAaABoAGgAaQBqAGwAbwByAHcAfgCCAIMAgAB3AHAAZgBbAE8AQgA3ADEALwAyADgAPwBGAEwAUABPAEcAOwAuACAAFAAKAAMAAAAAAAAAAAAAAAAA/////wAAAQABAAEAAgACAAMAAwADAP///f/7//r/+v/3//T/8v/t/+n/4P/b/9H/zv/S/87/yf/N/8P/vf+6/7r/yv/R/9L/zP/K/8r/yv/A/7//wv+9/7f/uf+t/4//lf+U/5H/iv+d/6L/rf+o/63/r/+w/7D/t/+8/8j/zP/Z//j////8//v//f/+//f/7f/n/+v/8v/w//X/+/8AAAAAAAAAAAAAAAAAAAAA+//8//v///8AAAAAAAAAAAAAAAAAAP7/+//6//r/+v/7//j/9P/z//L/7P/r/+v/4//d/9z/5P/+/wEAAgD3/+3/6//g/8P/tf+7/7X/uv+9/83/5v/5//f/9f/t/+r/6v/u/+f/0v/E/7//wv/Q//X//v8AAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/1//H/8v/x/+//7//y/+b/4f/n/+n/6v/V/9P/2//2/wAA6P/h/9j/zv/F/77/tf+r/6L/mv+S/4z/if+H/4f/iv+P/5b/n/+q/7b/xP/Y//j/HABAAGQAhQCeAKYAoACXAJEAlQCgAKYArQC0ALkAvQBiAGQAZQBlAGQAYgBfAF4AXgBhAGYAagBsAG8AcQB1AHUAbgBmAF4AUwBIADwAMwAtACwALgA0ADsAQgBHAEsASQBCADgALAAfABQACgADAAAAAAAAAAAAAAABAP////8AAAEAAQABAAIABAAEAAMAAQD+//z/+//6//r/+v/1//X/8P/t/+T/3P/U/9P/1//R/8n/zP/L/8H/vP+1/8j/z//Q/8n/xP+//8T/vv/A/8L/v/+3/7n/pP+N/5j/lv+S/4z/of+l/63/p/+u/7H/r/+y/7r/v//I/8v/1v/1//z//P/7//3//v/+//P/8P/0//n//P8AAAAAAAAAAAAAAAAAAAAAAAAAAPv//P/7//3/AAAAAAAAAAAAAAAAAAD+//v/+v/6//v/+//6//j/9P/y/+v/6v/l/9//3P/f/+T//P/9//j/8P/p/+j/3f/B/7T/r/+w/7z/vv/J/97/+f/8//r/9f/j/+X/7//k/8v/yf/D/8H/yf/q//f////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/5//r/9P/v/+//8v/t/+n/7f/n/+f/2P/V/9z/9/8AAOb/3//X/83/xP++/7P/qf+g/5j/kv+M/4n/iP+I/4r/kP+X/6D/q/+9/8f/3f/6/xsAOwBZAHUAiwCVAJQAjACGAIsAlwCiAK0AtQC6AL0AXwBgAF4AXABZAFYAVQBWAFcAWgBfAGQAZgBmAGgAbQBuAGcAYQBZAE4AQgA6ADMALwAtADAANAA7AEEARABFAEQAPwA3ACsAHgATAAkAAwAAAAAAAAAAAAAAAQAAAP//AAABAAEAAgADAAQABAABAP///v/9//v/+v/6//r/+P/4//P/7f/i/9v/1v/V/9H/zv/L/8v/zv/H/73/uv/E/8//y//I/8T/u//C/7z/v//A/7r/t/+2/6H/lf+b/5j/k/+R/6X/pP+q/6n/sv+3/7H/s/+3/77/xP/I/9H/6f/4//z/+//9//7//v/+//3//P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//v/+//9/wAAAAAAAAAAAAAAAAAA/v/7//r/+v/7//3/+//6//b/8v/n/+f/5f/d/9z/4v/j//T/7v/n/+P/3f/Z/87/zv+2/6P/s/+7/7//xf/b//v//v/7//n/5//k/+3/5P/N/8z/wf/G/9T/5v/t//n//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//n/8v/v//D/7//w/+//6f/q/97/1v/d//f/AADl/97/1//N/8T/vv+x/6j/n/+Y/5L/jf+K/4n/if+M/5D/l/+g/6z/vf/J/+H//v8bADcATwBlAHcAggCGAIEAfQCDAI8AmwCnALMAvAC+AFYAVgBUAFEATQBJAEkASwBOAFEAVgBcAGIAZQBoAGsAawBmAGAAVwBLAEAAOgA3ADQAMgA0ADgAPQBCAEQAQwBCAD4ANgApAB0AEgAJAAIAAAAAAAAAAAAAAAAA////////AAABAAEAAwADAAIA/////wAA///+//z/+v/6//r/+v/4/+7/3v/X/9L/1P/P/83/y//K/8v/0f+9/7P/w//R/8r/yv++/8D/wv+7/77/vf+x/7P/r/+m/5P/lf+S/5P/mv+o/6D/qv+v/7P/sf+z/7L/sv+5/8L/yP/S/+T/+P/9//v//v/+//7//v/+//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/f/6//v//P8AAAAAAAAAAAAAAAAAAP7/+//6//r/+v/7//v/+v/3//D/5P/j/+P/4P/a/97/3v/o/+j/5P/j/9b/yv/H/8j/tf+l/7D/uP/E/8r/2//7/////P/4/+z/7//w/+T/1P/N/8n/zP/i/+3/8v/4//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//b/8P/v//D/8f/v//P/8P/j/+H/5v/3/wAA5f/e/9f/zv/F/77/sv+p/6D/mf+U/4//jP+L/4z/jv+S/5j/oP+r/73/y//l/wEAHAAzAEYAVwBlAG4AdQB2AHYAfACIAJMAnQCtALwAwABNAEoASQBHAEIAPQA8AD4AQwBHAEsAUwBcAGQAaQBuAG4AaQBiAFkATQBCAD0APAA6ADgAOQA8AD8AQwBGAEUAQwA+ADUAKAAbABEACAACAAAAAAAAAAAAAAD//////////wAAAAABAAMAAwABAAIABQAGAAYABQACAP3/+//7//r//P/x/9z/1P/P/9D/0//R/8z/zf/Q/9X/wv+s/7z/y//Q/8r/vf++/8D/wf/D/7z/s/+2/7L/qv+V/4//iP+V/6L/o/+e/6X/sP+z/67/rf+w/7H/vP/F/8r/0v/i//f//v/8//7//v/+//7//v//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+//7//v/AAAAAAAAAAAAAAAAAAAAAP3/+//6//r/+v/7//r/9//w/+T/4f/Y/9f/1P/X/+H/6f/n/+b/3//T/83/0f/C/7b/n/+s/8D/yf/V/9//+f////v/+P/x//r/9//p/93/1f/a/9j/3v/v//L/+P////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/5//H/7//x//H/9f/4//L/5P/j/+n/+/8AAOX/3//Z/9D/x/+//7X/rP+j/53/l/+T/5D/j/+P/5H/lf+a/6H/rP++/87/6f8FAB0AMQA/AEsAVQBdAGUAawBuAHUAgACKAJUApwC5AMAARABBAD8APQA4ADMAMgA0ADkAPwBEAEwAWABiAGoAcABxAGsAYgBaAFIASQBDAEAAPgA9AD0APgA/AEMARwBHAEQAPgAzACcAGgAQAAgAAgAAAAAAAAAAAP///////////////wAAAAABAAMABgAIAAoACgALAAoABgAAAP3//f/7//v/8//d/9P/0P/R/9L/1P/M/87/0f/V/8r/rf+y/7r/x//F/73/xf/A/8D/wf+1/67/tP+y/6j/l/+I/4f/kP+h/5//nP+m/7H/s/+s/6n/sf+1/7X/w//F/9D/3v/y//3//f/+//7//v/+//7//v///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPv/+//7/wAAAAAAAAAAAAAAAAAAAAD///z/+v/6//r/+v/6//r/8f/s/+T/2P/N/9H/1//h/9//3//c/9r/0v/j/+X/x/+y/6b/s//E/9P/3P/o//j//f/7//f/9P8AAPv/6v/g/9T/3v/d/+H/7//y//n////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//f/z/+//7//z//r/+//y/+v/6//x//z/AADn/+H/3P/U/8v/wv+9/7D/qP+i/53/mP+V/5T/lP+W/5n/nv+l/7D/v//S/+3/BQAbAC0AOQBCAEoAUABXAF0AYABoAHcAhQCRAKEAswC8ADwAOAA2ADMALwAsACsALQAyADgAPwBIAFQAXQBmAG0AcABrAGIAWwBWAE4ARgBCAEAAQAA/AD4AQABFAEcARgBEAD0AMgAlABkADwAHAAIAAAAAAAAA/////////////////////wAAAQAGAAoACwALAAsACwALAAcAAQD+//7/+//2//H/3//X/9L/0f/R/9f/zP/M/9D/1P/J/6//sf+t/8L/vf++/8L/v/+4/67/rf+o/6f/rP+n/5L/jP+N/5n/mv+e/53/p/+u/7L/q/+o/6//t/+z/77/xP/Q/9v/7v/9//3//v/+//7//v/+//7///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD9//v/+//+/wAAAAAAAAAAAAAAAAAAAAD+//z/+//6//r/+v/6//X/8f/m/9r/0P/S/9z/3//Y/9j/1f/d/9z/4v/X/73/rP+s/7X/zf/k/+X/9v/z//v//v/2//T/+v/3//T/5v/X/9z/3f/m/+7/8P/1//3//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/9v/w/+//8P/4//n/8f/v//H/8//8/wAA6f/k/9//2f/Q/8b/v/+2/67/qP+k/6D/nf+a/5r/m/+e/6P/q/+2/8P/1v/t/wEAEwAjADAAOgBDAEgATgBSAFQAWwBtAIEAkACdAKsAtgA2ADEALQArACkAJwAlACYAKgAwADkARABPAFcAXgBlAGoAaABgAFoAVgBQAEgAQgBAAD8APgA+AEEARABEAEMAQQA6AC8AIgAXAA4ABwACAAAAAAAAAP//////////AAAAAAAAAAAAAAAABwAKAAsACgAKAAsACgAFAP///f/+//f/9P/t/+L/2f/T/9D/0f/W/9f/0f/H/8P/yf/B/63/pv+2/7n/uf+1/7P/rP+n/6z/qf+e/6T/oP+Q/4//kv+a/53/ov+g/6r/pf+y/6r/o/+q/7T/t/+6/8X/zf/Y/+v//P/+//7//v/+//7//v//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD7//v//P8AAAAAAAAAAAAAAAAAAAAAAAD+//3//P/7//r/9//0/+//5P/Y/8//1v/b/9z/2P/R/8r/0f/c/87/x/+6/6//tv/F/+D/7P/y//v/9P/8//z/9f/t//n/+//y/+b/2P/e/9v/5f/v/+//8//6//7//v/+////BAAEAAMAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//v/8v/v//D/+P/5//H/8P/x//X///8AAOz/5//j/97/1v/M/8P/vv+1/7D/rP+p/6X/o/+i/6L/pf+q/7H/vv/H/9n/7P/+/w8AHQAoADMAPQBEAEsATwBSAFUAYwB5AI0AnQCpALMAMgAtACkAJgAkACMAIgAhACQAKgAzAD4ASABPAFYAXABgAF8AWgBVAFEATQBHAEIAPgA8ADsAPQBAAEIAQAA+ADwANgArAB8AFQANAAYAAgAAAAAAAAD//////////wAAAQABAAAAAAABAAcACwALAAsACgALAAkAAgD7//n/+P/z//D/5v/Z/9f/0f/Q/87/0P/W/9b/yP+2/7//x/+z/6b/sv+1/7L/p/+u/63/q/+u/57/jv+T/5D/if+O/5X/lP+d/6P/nv+p/6P/sf+q/6P/qv+0/7n/t//C/8v/0//r//r////+//7//v/+//7///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P/6//v/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//f/7//X/8v/u/+L/1v/V/9z/3f/e/9v/0f/G/8b/yP/A/7z/tP+t/8b/4v/w//T/9//7//v//P/8/+7/7P/6/wEA9f/s/93/4//l/+7/8P/v//H/9v/+//7//v8FAAcABwAGAAQAAgD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//X/8f/y//r/+f/x/+//8v/4/wAAAADv/+v/6P/j/9z/0//J/8L/vv+9/7b/s/+w/63/q/+r/63/sf+9/8H/zP/c/+7/AQAUACIAKgAvADcAPgBGAE4AUgBUAF4AcwCJAJwAqwC0ADEALQAoACMAIAAfAB8AIAAhACUALAA2AD4ARgBNAFMAVQBUAFIATwBMAEkARgBCAD4AOgA5ADsAPQA8ADsAOQA3ADEAKAAdABMADAAGAAIAAAAAAP///////////////wIAAQABAAEABAAJAAsADAALAAoACwAIAP7/+P/2//T/7v/r/+P/1v/P/8r/yv/J/8r/0//T/8T/u//B/8X/u/+x/6r/rf+t/6P/of+m/57/mP+M/4v/j/9//4z/k/+O/5P/o/+n/6H/p/+k/7D/sf+s/7D/uP+7/7r/v//K/9L/5v/4/////v/+//7//v///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz/+//6////AAAAAAAAAAAAAAAAAAAAAAAAAAD+//z/9//z/+7/5f/c/93/3f/g/9//4P/a/9r/1f/D/7z/q/+y/7T/vv/f//X/8v/3//v/+v/6//z/+v/n/+z/BAADAPj/7v/i/+b/6v/w//D/8P/w//X//P/+/wEACQAIAAcABgAGAAQA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//n/+//+//v/8v/w//T//v8AAAAA8//w/+3/6P/i/9r/0v/L/8X/wv/B/8D/vv+9/7b/tP+1/73/vv/E/9H/4f/0/wkAHgAsADMANAA1ADoAQQBJAFEAVQBeAHEAhgCaAKkAsQAwAC0AKAAjAB4AHAAdAB8AIQAjACcALgA2ADwAQwBIAEwATgBOAE0ASgBHAEUAQwA/ADsAOAA4ADcANQA1ADQAMQAtACUAGwASAAsABQABAAAAAAD///////////////8CAAEAAQACAAcACwAMAAwACwAKAAoABQD7//b/9P/y/+v/5P/a/87/zf/I/8v/zf/G/8f/wv+9/7//wf/E/77/uv+x/6n/pv+V/5T/mf+Z/5H/k/+N/5D/iv+Q/5T/lP+h/6n/qv+o/6T/nP+s/63/r/+w/7H/vP+8/7T/wP/N/+L/9v////7//v/+//7/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//v/+//9/wAAAAAAAAAAAAAAAAAAAAAAAP7/+//6//X/8f/q/+X/4P/i/+b/4//h/+D/3//m/9v/yP/E/7b/uv+2/9T/+f/w/+v/9//7//r/+f/8//T/7v/3/wUAAwD///n/7P/u//L/8P/x//D/7//0//n//v8FAAkABwAGAAcACAAFAAEA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//n/9//7/wAAAAAAAPb/9P/x/+3/6P/i/9z/1v/S/8//zf/M/8n/xf/B/7//v//A/8P/yv/W/+f/+/8RACUANAA9AD8AOgA7AEEASQBSAFgAXwBxAIYAmwCnAKkALwAsACgAIwAeABwAHAAeAB8AIQAkACgALgA0ADoAPwBDAEgASgBKAEgARgBEAEMAQQA8ADcAMwAxADEAMgAxAC0AKAAhABkAEQAKAAUAAQAAAAAA////////////////AAABAAEAAwAJAAwADAAMAAsACQAHAAMA///3//P/8P/r/+P/1P/K/8n/y//R/9H/zf/F/8P/vv+8/8D/wP+9/73/rv+q/5X/jf+f/57/lP+K/4r/iv+P/47/lf+O/5H/pf+q/7H/qP+W/5f/p/+u/7H/r/+v/7L/w/+5/7//zP/Z/+7//f/+//7//v8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P/7//z///8AAAAAAAAAAAAAAAAAAAAA///8//r/+v/3//L/6//k/+L/5f/q/+b/5P/i/+L/5f/i/+L/2//Q/8j/v//Q/9//0v/j//v/+f/5//P/+P/v/+3/BQAFAAIAAQABAPL/8P/1//P/8f/v/+//8f/3/wIACQAIAAUABAAGAAcABAACAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAAD6//j/9v/z/+//6//m/+L/4P/e/9z/2//Y/9P/zP/I/8f/yf/N/9T/3//u/wEAFwApADgAQgBDAD4APwBEAEwAVQBcAGMAdACJAJsAowCjAC4AKwAnACIAIAAeABwAHAAdAB8AIQAkACcALAAzADcAOwA/AEIAQwBEAEIAQQBAAD4AOwA2ADEALwAxADEALgAoACMAHQAXABAACQAEAAEAAAAAAAAA/////////////wAAAQACAAYACwANAA4ADgANAAoABwAHAAUA/f/0//H/7//n/9b/yv/H/8r/yP/J/8v/zv/U/8n/t/+8/7f/uv+8/7X/qf+Q/5T/mv+X/43/g/+F/5X/lf+V/5T/k/+Y/5j/m/+l/6L/lP+R/57/rf+w/7P/s/+2/8//0v/I/8r/1P/p//z////+/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP3/+v8AAAAAAAAAAAAAAAAAAAAAAAAAAP7/+//6//r/+v/5//X/7v/q/+7/7f/q/+j/4//k/+f/7f/u/+L/1v/P/8D/w//D/8T/0//p//f/9f/y//b/9f/6/wUABAACAAEAAAD6/////f/5//P/7//v//H/9v8CAAIAAAAAAAIABAAEAAIAAAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///8AAAAA/f/7//r/+f/3//T/8P/u/+z/6//q/+r/5//h/9r/1f/T/9b/2v/h/+v/+P8JAB0ALgA7AEMAQgA/AEMASABOAFYAXgBnAHUAhgCTAJoAnAAsACkAJQAjACEAHwAcABsAHAAeAB8AIAAhACUALAAwADIANQA4ADwAPgA9AD0APAA6ADgANgAxADAAMQAwACsAJAAeABoAFQAPAAkABAABAAAAAAAAAAAA/////////////wAAAgAIAA0ADwARABEADwAMAAgACAAHAP//9//4//j/7//c/8z/yP/H/8X/yv/O/9D/3f/U/7//vf+6/7H/sv+q/6D/jv+M/5D/iP+H/4f/hf+T/5f/lv+W/5n/mP+V/5n/n/+c/5T/kv+h/67/sP+y/7X/tf/K/9X/zf/J/9P/4//1//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAD+//v/+v/6//r/+v/6//f/9v/z//H/7P/s/+f/4//p//n/9v/l/9//0P/G/8D/wf+8/8H/1//j/+7/+v/9//P/AQADAAMAAwACAAIAAwABAP7/+v/z/+//7//x//f////+//7//v/+/wEAAQABAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///8AAP///v/+///////9//r/+P/4//j/9//2//T/8P/p/+P/4v/l/+r/8f/7/wYAEgAiADEAPQBEAEMAQwBIAE0AUABWAF0AZgBzAH8AiQCRAJcAKwAnACQAIwAjACEAHgAcABwAHQAcABwAHQAfACQAKAAqACwAMAA1ADgAOAA5ADkAOAA3ADUAMQAwADEAMAAqACMAHQAYABIADQAIAAQAAQAAAAAAAAAAAAAA/////////////wAACAANABEAEgATABEADQAJAAgABwD///v//f/8//T/5P/V/8//yf/F/8P/y//U/+P/1/+6/7v/sf+o/6b/k/+N/4z/g/+F/4L/iP+H/4H/kP+R/5H/mv+P/5P/mf+a/5//oP+d/5r/qf+r/7P/sf+7/7b/yP/S/8//zv/R/93/8f/8////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD9//z/+//6//r/+v/6//n/8//x/+3/8P/x/+v/5v/t/+3/8P/p/+L/2P/R/8f/tf+2/8v/zv/l//7/AQD5/wEAAQACAAMABAAFAAYAAwD+//r/8//w/+//8f/3//7//v/+//7//v///wAAAQD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAAAAAEAAgAEAAYABQACAAAAAAABAAEA///9//v/9v/x//H/9f/6/wEACgASABoAJgAyADwAQgBDAEUASQBOAFIAWQBfAGYAcQB6AIIAigCSACwAKAAlACUAJgAkACAAHgAdABwAGgAaABoAHAAfACIAJAAmACoALgAxADMANgA5ADkAOAA1ADEALwAvAC0AKgAlAB4AFwARAAsABwADAAEAAAAAAAAAAAAAAP////////////8CAAkADgASABUAFQASAA4ACgAKAAgA///9//3//P/3/+z/5P/b/8//y/++/7r/1//h/83/tf+u/6f/nP+d/4r/iv+O/4f/hf+F/47/g/+L/4z/l/+l/57/jv+L/5v/nP+p/6//rv+s/7P/tP+z/6//tf+0/8//1f/J/8j/yv/T/+z/+P8AAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///7//f/8//v/+v/3//P/8f/z//P/9v/1//H/7v/p/+r/8f/o/+D/1v/K/7v/r/+8/8L/0v/y/wIA+f///wAAAQACAAUACAAJAAIA/v/+//f/8//y//X/+v/+//7//v/+//7//v///////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///8AAAAAAQADAAUACAALAAwACwAJAAcACAAJAAcABgAGAAQAAQACAAUACQAOABUAGwAgACgAMAA3ADoAPgBEAEgATQBSAFwAZQBsAHMAegB+AIQAiwAtACwAKgAqACoAKAAjAB8AHQAbABoAGQAZABkAGwAdACAAIgAlACcAKwAvADUAOAA5ADgANQAwAC0ALAArACkAJQAeABYAEAAKAAYAAwABAAAAAAAAAAAAAAD/////////////AgAKABAAFQAYABcAFgAUABAADgAMAAQA///8//v/+f/x//L/6v/h/9T/u/+y/8r/yf+n/7L/pP+i/53/nf+Y/5P/kf+P/43/jf+P/4n/iP+C/6H/tP+a/5D/kP+P/6f/t/+4/73/tv+2/7v/s/+t/6//sf/b/97/0v/F/8P/y//c//f/AAD//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///4//T/9P/y//H/9P/1//f/9f/y//L/7v/p/+r/7v/j/93/1P/G/73/tv+0/8L/7/8DAAAA/v8AAAAAAQAFAAkABwD///7//v/9//r/+f/7//7//v/+//7//v/+///////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v//////AAAAAAEAAwAGAAoADgASABQAEwARABEAEQARABAAEgASABEAEgAVABYAGAAbAB8AIgAlACkALAAxADgAQABGAEsAUgBcAGkAcQB2AHkAegB9AIIALwAwADEAMAAvACwAJgAgAB0AHAAcABsAGQAYABkAGwAdAB8AIgAkACcAKwAxADQANgA2ADQAMAAtACsAKgAoACMAHAAUAA8ACgAGAAMAAQAAAAAAAAAAAAAA/////////////wIACwARABcAGwAaABoAGQAVABMAEAAKAAEA/f/8//n/9P/x/+j/4P/X/8n/t//D/8T/q/+x/6H/of+o/6D/m/+U/5H/n/+f/5D/iv+M/37/gf+k/7b/q/+h/5v/j/+t/7f/vP/J/7//tv+0/7f/sf+i/6b/wf/a/9b/yv/G/8n/1//t////AAD///7//v///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAA9v/3//b/9P/x//T/9f/3//f/8//y//H/7P/p/+n/5//f/9X/z//G/7n/rf+8/+3/BgD9//3//v/+////AgAFAAMA/v/+//7//v/+/wEAAQABAAEA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///////////8AAAAAAAABAAMABwAMABEAGAAcAB8AHwAdAB0AHAAcAB4AHwAfACIAIwAgAB0AHQAdAB4AHgAfACIAKAAvADcAPwBHAE8AWABkAGwAcgBzAHIAcwB1ADIANQA2ADUAMwAvACkAIQAeAB0AHQAcABoAGAAZABsAHAAeACAAIQAjACYAKwAvADMANAAzADIAMAAuACsAJgAhABoAEwAOAAoABgADAAEAAAAAAAAAAAD///////////////8DAAwAEwAaAB0AHAAcABwAGAAVABQADwAKAAMA///7//j/8v/q/+L/3f/U/8n/w//Q/8//tP+q/6n/r/+m/47/if+Y/6b/oP+K/4b/hP9//4n/qv+6/7D/rP+c/6H/q/+y/7z/z//P/8D/uv+3/7T/q/+l/7L/xP/Q/8n/xv/C/9L/4v/8////AAD///7//v///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAPz/+P/3//X/9P/0//T/9f/2//b/9P/x//D/6v/o/+r/5f/W/9D/yv+6/6v/t//k//z/+//+//7//v/+/wEAAwABAP///v/+/wEABQAHAAYABAABAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wEAAQAAAAAAAAAAAAAAAQADAAcADQAWAB8AJgAtAC8ALQApACcAJQAmACgAKwAuACwAJAAdABkAFwAUABMAFQAYABwAIgApADMAPgBIAFAAWABeAGQAZwBlAGQAZAA1ADkAOgA4ADQALwAoACIAHgAeAB0AHQAbABoAGgAbABwAHQAdAB4AHgAgACUALAAwADEAMwA1ADUAMgAtACYAIAAZABMADQAJAAYAAwABAAAAAAAAAAAA/////////////wAAAgAMABMAHQAgAB4AHgAeABsAFwAVABQAEwAOAAgABQABAPn/8P/p/+b/4f/Y/9n/3P/R/7X/sP+v/7H/p/+L/4T/nf+r/6P/mv+Q/4j/jf+W/53/tf+8/8D/tv+y/6//tf/B/9P/0//M/8H/v/+3/7X/tP+w/7f/y//M/9H/zf/O/9f/9f///////v/+//7//v///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAIAAQABAAAAAAABAAAAAAAAAPj/+f/6//r/+f/3//b/9//3//T/8P/x/+z/5//n/+z/4v/U/8v/u/+q/7H/2//2//z////+//7//v8AAAEAAAD+//7/AAADAAcACgAHAAQAAQAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wEAAwAFAAMAAgAAAAAAAAAAAAEAAwAIAA8AGQAkADAAOgA+ADoAMwAwACsAKQArAC4AMAArACEAFwARAAwACAAHAAkADAAQABQAGwAlADEAPABFAEsAUABWAFkAVwBSAE8AOQA8ADwAOQAzACwAJQAhAB4AHQAdAB0AHAAaABoAGwAcAB0AHQAcAB0AHgAkACoALgAwADUAOQA5ADUALwAnACAAGQASAA0ACQAGAAMAAQAAAAAAAAAAAP//////////AAABAAQACgAUAB8AIgAgAB8AHwAdABgAFwAYABoAHAAZABYADgAGAPv/8v/t/+n/4//m/9n/qP+v/6//rf+q/6j/kf+D/6D/qv+t/7H/r/+p/6f/l/+a/6n/wP/M/8v/xf/F/8f/yv/Q/8v/zv/J/8D/uf+3/7b/uv+4/8j/zf/V/9n/2f/e/+T/9P/6//7//v/+//7/////////AAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQACAAIAAgACAAIAAQABAAEAAQABAAEA/v/4//j/+P/4//j/9//4//j/+f/5//L/8//y/+n/6f/u/+v/2//M/77/rv+0/9n/9f8BAAAA/v/+//7/AAABAP7//v/+/wAAAQAEAAkABgADAAEA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAABAAAA/v/+//7//v/+////AwAHAAsADAAJAAQAAQAAAAAAAAABAAMACAAQABkAJQAyAD4AQwA+ADgANQAwACsAKwArACgAIgAXAA0ABgACAAMABAAHAAkACwAMAA8AGAAiACwANgA+AEQASQBMAEoAQwA8AD0APwA9ADkAMQApACMAIAAgAB8AHgAeAB0AGwAbABwAHQAfAB8AHgAeAB8AJAAqAC4AMwA5AD0APAA2AC8AJwAgABgAEQANAAoABwAEAAEAAAAAAAAAAAD///////8BAAQABQAHAA0AGAAiACMAIQAhACIAHwAbABsAGgAdACAAJgAlACIAHAAOAAEA9f/u/+n/5f/G/5P/tf/C/7L/pf+m/5j/if+a/6L/o/+p/7P/sv+l/5r/mf+h/8H/0v/c/9r/2//f/9r/3v/b/9P/0//P/8v/xv+y/7n/wP/H/9f/4P/m/+T/4P/h/+7/9P/5//7//v/+//7//v/+////AAAAAAAAAAABAAEAAQABAAEAAQABAAIAAgACAAIAAgACAAMAAwADAAIAAQABAAEAAQD9//v/+f/9//7/AAACAAEA//8AAAAAAQAAAPv//P/z/+//7f/o/97/zf/F/7P/wv/j//X///8FAP7//v/+////AQD///7////+////AgAIAAYAAwD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AAAFAAgACgAIAAQAAQD+/wEAAwAGAAoADwASABMADwAIAAIAAAAAAAAAAQADAAgADwAZACQALwA6AD4AOgA2ADMALwArACcAIwAdABUACwACAAIAAwADAAQABgAIAAgACQAMAA8AEwAbACUALgA0ADoAPgA8ADcAMQA/AEAAPwA6ADIAKwAmACMAIwAiACEAIQAfAB4AHgAeACAAIQAhACAAIAAgACQAKgAvADQAOwA9ADwANgAtACYAIAAZABMADgALAAcABAABAAAAAAAAAP///////wIABwAJAAsADgATABwAJQAmACMAIwAkACEAHQAeAB4AHgAkADAAMgAvACwAJAAUAAIA9v/u/+v/zv+d/7L/v/+2/6P/o/+j/5D/i/+X/5v/nf+X/5j/oP+a/5z/uP/I/9n/6v/v/+f/5v/z//P/7//t/+n/5P/i/+D/z//B/83/zP/Y/+z/+P////T/7P/v//P/9//+//7//v/+//7//v//////AAABAAEAAQABAAEAAQACAAIAAgACAAIAAgADAAMAAwADAAQABAADAAIAAgACAAEAAAAAAAAAAQACAAQABgADAAIABQAHAAoACgAFAAMA///w/+r/5P/h/83/wv+2/8X/5P/0//z////9//7//v8AAAEA///+//7//v///wIABwAEAAIA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAYADAAQABIAEQANAAoABwALAA4AEAASABUAGAAXABIACgADAAAAAAAAAAEAAwAHAA4AFgAhACoAMgA3ADcANAAxAC0AKQAiABoAEwAKAAEAAgADAAMAAwAEAAYABwAIAAgACwANAAwADAAUABsAIAAmACoALAAsACsAQQBCAEIAPwA5ADIALAApACkAKAAmACUAIwAhACEAIQAiACIAIgAhACAAIAAjACoALwA0ADkAOgA4ADMALAAmACEAGwAVABAACwAIAAQAAQAAAAAAAAD/////AgAHAA0AEQAUABYAGgAgACcAKAAlACQAJQAiACAAIgAjACMAKwA0ADcANgA0ADAAJgAWAAQA/P/3/+L/vv+w/73/u/+i/53/o/+c/5f/kP+V/6T/n/+g/6j/nv+4/8n/3P/q//P/9f/u/+//+/8EAPr/9v/5//L/6v/j/97/0P/a/+b/6////wcADAAGAP//+//3//v//v/+//7//v/+//7//v///wAAAQABAAIAAgACAAIAAgACAAIAAwADAAMAAwADAAQABAAEAAMABAADAAIAAQAAAAAAAAABAAMABAAHAAgABgAGAAkADQAMAA4ACQACAPr/8f/k/9L/yv++/7r/sf/E/+T/8P/1//z/9//+//7/AAACAAEAAAD/////AQADAAQAAgD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wAAAQALABEAFQAZABgAFwAWABYAFgAXABcAGQAaABsAGQAUAAsAAgD/////AAABAAMABgAMABMAHQAlACsAMQAzADEALgArACYAHAASAAkAAgACAAIAAwAEAAMAAgAEAAYACAAJAAoACwAKAAgABwALAA8AFQAaAB4AIwAnAEUAQwBEAEQAQAA5ADMALwAwADAALAAoACUAJAAkACMAIgAiACMAIgAhACEAJQArAC8AMgA1ADYAMwAuACkAJQAhAB0AFgAQAAwACAAEAAEAAAAAAAAA//8AAAQADAASABgAGwAeACAAJQAqACoAJwAmACcAJgAlACsALwAzADUANwA3ADgANQAxACsAIQARAAgAAADx/9n/xf+2/6//oP+l/6X/lv+g/7D/uv+8/7T/q/+v/6X/xv/e/+7/+f8AAPz/+f/8/////P/4//L/8P/y/+3/6P/j/9r/3v/4/xIAGwAaABcACgAHAAgACwAIAAUAAAD/////////////AAAAAAEAAgACAAIAAgADAAMAAwADAAMAAwAEAAQABAAEAAUABAAEAAQABAACAAAAAAABAAQABQAHAAsACwALAAoADgARABEADAAKAAAA9//w/+f/3f/S/8L/tv+9/6n/vf/j/+3/8f/5//T//f///wAAAAAAAP//AAAAAAEAAgABAP///v/+//7//v/+//7//v/+//7//v/+/////v/+//7/AAAEAAkACwAWABoAHQAfACAAIAAfAB0AHQAdAB0AHAAcABoAFgANAAEA/v/+////AAACAAUACgAQABgAIAAmACsALgAtACoAJgAfABQACQADAAQABAADAAQAAwABAAAAAgAEAAcACQAKAAoACAAGAAQAAQADAAkADgATABkAHwBIAEIARABHAEQAQAA6ADcAOAA3ADIALQAqACgAKAAmACQAJAAkACMAIgAkACkALQAvAC8ALwAuACwAKQAmACMAIAAdABcAEQAMAAkABQABAAAAAAAAAP//AQAHABAAGAAdACEAJAAnACkALQAsACkAKAAoACsALgAzADUAOQA4ADcANgA4ADUAMAAqACEAEQAIAPz/7//Z/7n/oP+h/5//pv+l/57/pP+0/7X/sv+w/7D/s//D/9n/8/8AAAcAEQAWABAADgAKAAQA/f/6//b/8//v/+f/6f/i/+v/BwAiACQAHwAbAA8ADAAXABkAFgALAAYAAwACAAEAAAD//wAAAAAAAAEAAwADAAMAAwADAAMABAAEAAQABAAFAAUABQAGAAUABAAEAAQABAACAAQABwAJAAsADwARABMADgAJAA4AEQAJAAMAAAD1/+//7v/m/+D/2f/I/8H/sv+n/73/3f/p/+///f/2//7////+//7//v/+//////8AAAAA//////7//v/+//7//v/+//7//v/+/wAABAAFAAQAAQAAAAYACwAQABUAFgAeACEAIwAlACYAJQAiACEAIAAfAB4AHQAbABgAEQAGAP7//v/+////AQAEAAgADQAUABsAIgAmACgAKAAkAB4AFgAKAAIAAwAEAAMAAwADAAIAAAAAAAEABAAGAAgACQAJAAcABQADAAEA///+/wMACAANABQATABEAEgATQBLAEcAQgA/AD8APgA6ADUAMgAwAC8ALQApACYAJAAjACQAJQAoACsAKwArACkAJwAlACUAJAAiAB8AHAAXABEADQAJAAUAAQAAAAAA/////wIACgATABwAIQAlACgALAAuAC8ALwAsACsALwA2ADcAOgA7ADoAOgA4ADkAOgA2ADAAKgAgAA8ABQD2/+f/0f+x/5P/i/+U/6L/pv+i/6D/ov+w/7n/uP+3/7L/zv/q//7/DAAaACAAJQArACsAJwAZABUACQABAPb/8//m/+3/9f8FABQAJAAlACIAGgAXABwAHwAgAB0AFQAKAAgABwAFAAQAAgABAAEAAQABAAMAAgADAAMAAwAEAAQABAAFAAUABQAGAAYABgAGAAUABQAFAAQAAwAJAAwADwARABIAFAAVAA0ACAAOAAsAAwD9//v/8v/r/+7/6P/l/9r/zf/G/8D/sv/B/+P/6f/v//r/+f////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7///8EAAcACAAIAAYACAANABEAFgAbAB8AHwAlACcAKQAqACkAJgAkACMAIQAgAB4AHQAbABYADAD///7//v///wEABAAHAAwAEQAXABwAIAAhACAAHAAWAA0ABgADAAIAAgACAAEAAQAAAP7///8CAAUABwAHAAcABwAHAAUAAwABAP///v/8//3/AwAKAFAASwBQAFUAUwBOAEoASABHAEUAQwA/ADwAOQA3ADUALwAoACMAIwAlACYAJQAmACYAJQAjACEAIQAiACMAIgAgABwAFwASAA4ACgAFAAEAAAAAAP////8DAAwAFwAfACQAKAAsADAAMgAxADEAMwA3AD8AQABAAD8APQA8ADsAOQA7ADoANwA0ADAAJwAXAAsA+//p/9b/v/+e/3n/kv+f/6v/n/+e/6P/sv/B/7j/sf++/9b/9v8LABgAJQArADIAPQA8ADEANQAwACIAFgAGAP7/8//9/woAEgAcACUAJAAlACIAHQAiACQAJAAjAB8ADwANAAwACgAHAAQAAwACAAIAAgACAAIAAgACAAIAAgAEAAUABQAGAAYABQAGAAUABgAGAAcABgAGAAgADwATABQAFgAWABYAGAASABIAFAAIAP3/+P/4/+//6v/v//L/8//l/9z/1f/T/8r/3//y/+//7//9//v////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wIABgAJAAoACQANABIAFAAYABwAIAAjACcAJgAqACsALAArACgAJgAlACMAIgAgAB8AHQAZAA4AAQD+//7///8BAAMABgAKAA8AEwAWABgAGQAXABMADAAKAAgABAACAAIAAQAAAP///f/8//3/AQAFAAcACAAHAAcABwAFAAMAAQD///7//v/8//v/AgBYAFQAVgBZAFcAUwBRAFIAUQBOAEwASABFAEEAPwA8ADUAKwAlACMAJAAjACIAIQAgAB8AHgAcABwAHgAhACEAHwAcABgAFAAPAAoABQABAAAA///+////BQAQABoAIgAnACsAMAA0ADUANAA1ADoAQwBGAEQARABCAEEAQAA/AD8AQAA/AD4APQA7ADEAIAAOAPr/5f/b/9P/u/+L/5b/mP+p/6b/qP+v/7v/yf+7/6z/uf/T/wEAEgAmADQAOgBAAEQAPABAAD8APAA2ACsAGQARAAgADAAQABoAHwAkACcAJwAnACMAKAApACgAKAAkABkAEgAQAA8ADQAIAAUABAADAAIAAgACAAIAAgACAAIABAAGAAYABQAGAAUABQAFAAYABwAHAAgACwAOABYAFwAZABkAGgAaAB4AIAAdAB4AEwAFAP3/9P/v/+r/9f8EAAUAAwD5/+3/4P/H/8r/8P/0//L/+v/6//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AQAFAAgACQAMABEAEAAZABkAHQAgACUAKQArACwAKwAtAC4ALQAqACgAJQAjACMAIQAgAB4AGQAOAAIA/v/+////AAACAAUACAAMAA8AEAAQAA8ADQAJAAoACQAHAAQAAgABAAAAAAD+//v/+//7////AwAGAAcACAAIAAgABwAEAAIAAAD//wAAAAD//wAAYABcAFsAWwBZAFYAVQBYAFoAWQBVAE8ATABHAEMAPwA4AC4AJgAjACEAIAAfAB0AHAAaABkAFwAYABoAHQAeABwAGwAZABQADgAJAAQAAQAAAP7//v8AAAgAEwAeACUAKgAvADIANQA1ADgAPABAAEQARwBIAEgASABGAEcASgBOAEwASwBIAEQAPQAxACIAEgACAOT/3f/Z/8D/kf+W/5j/r/+u/6z/sv/D/83/wP+2/8//5P8DABsAMQA9AEAAQwBBAEQAQwBCAEIAPwA3ACcAHgAVABUAFgAdAB0AJAAnACkAKQAoACsALAArACkAJgAeABkAEwATABIADAAIAAYABAACAAIAAgACAAIAAgACAAIABgAHAAUABQAFAAUABgAGAAgACAAMABEAEwAbABwAHQAcAB0AHQAlACcAJwApAB8AEgAKAPf/8v/4/w4AHAAbABUACAD1//L/0P/B/93/+//8//v/8P/5//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wMABwALAA8AEwAaAB4AGgAjACYAJgAqAC0ALgAuAC0ALQAuAC8ALAApACUAIgAhACAAHwAcABUACgADAP///v///wAAAgAEAAYACQALAAsACQAGAAcACQAIAAcABgADAAEA/////////v/7//v/+//+/wEABAAGAAgACAAIAAcABQADAAEAAQACAAIAAgABAGgAYwBgAF8AXQBaAFkAXQBgAF8AWQBUAFAASQBBAD0ANgAuACcAIwAgAB4AHQAbABkAFwAVABQAFAAXABoAGgAZABkAFwATAA0ACAAEAAEAAAD+//7/AQAMABgAIwApAC8AMgA2ADQANgA7AD4AQgBGAEkASgBLAEsATQBRAFYAWgBbAFcATgBEADsALwAjABgACQDm/9D/wf+u/5D/l/+e/7X/u/+z/7v/wv/F/77/w//b//D/DgApADsASABIAEcARQBEAEMAQwBCAEIAPgA0ADAAJQAfAB8AJAAiACUAKQArACsALAArAC0ALQApACUAIwAgABoAGgAVAA4ACgAIAAUAAwACAAIAAgACAAIAAgACAAMABgAFAAUABQAFAAYABQAIAAoAEQAWABgAIAAgACEAIAAhACAAJwAqACsALQAlABsAEwALAAQACgAYAB8AJAAcABMABgD7/+v/1v/R/+v////8/+z/9/////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/AQAHAAwAEAAVABsAIgAlACcAJwAuADAALwAwADAALwAuAC0ALgAxAC4AKgAkACEAHwAdABwAGQATAAsABAAAAP7///8AAAEAAwAFAAcACAAHAAUABgAHAAcABwAGAAUAAgD///7//f/+//3//P/7//v//v8BAAMABQAHAAcABgAGAAUAAwACAAIAAwADAAMAAQBzAGsAZgBlAGQAYgBjAGQAZQBjAF0AWABUAEoAPwA5ADMALQAoACMAHgAbABoAGQAWABQAEgASABIAFQAZABoAGAAXABUAEQANAAgABAAAAP///v///wMAEQAeACkALgAyADUAOAA2ADoAPQBBAEYASQBKAEsATABRAFcAXABgAGMAZwBgAFIARQA/ADEAFgACAPf/1f+3/6j/nP+Q/5r/rf+1/7v/t/+5/8L/xv++/8//5f/5/xkANwBIAE0ASwBJAEkASQBJAEkARgBEAD4AMgAyAC0AKwArAC8ALQAsAC4AMAAwAC8ALwAvAC8ALQArACgAKAApACQAGAASAA8ACwAIAAUABAADAAIAAgACAAMAAgACAAMABgAGAAYABgAFAAQACAAOABMAGAAbACYAJQAlACYAJAAjACUAJwAsADIAKQAjAB8AHAAVABEAGwAjACgAJQAlABgADwABAO//3f/Y//H/+//s//X////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wYADAATABgAHAAjACgAKgAuADMAMQA1ADMAMQAxADAAMQAwADAAMgAyAC8AKwAlACEAHgAcABkAFAAMAAQAAAD+//////8BAAIAAwAEAAQABgAHAAgABwAHAAcABgAFAAEA///+//7//v/9//z/+//8////AQADAAUABgAGAAUABAAEAAMAAgACAAMABAAEAAIAfwBzAGwAbABuAGwAawBuAG0AagBmAGAAWgBOAEEAOAAxACwAKAAiAB0AGgAXABUAEQAQABEAEQARABQAGAAZABgAFwAUABEADAAIAAMAAAD+//7/AQAHABcAJQAtADEANAA3ADkAOQA+AEIARQBJAEoASwBNAFEAWgBiAGcAawBvAHQAaQBXAEgAQAAsAAgA8//o/8T/rv+j/5j/l/+s/7b/uP+2/73/vv/F/8f/xv/Z//L/BgAuAEYAUgBRAEwATQBMAEwATABMAEwASQBIADYANAAwAC0AMAA0ADUANQA1ADUANQA1ADQANAA0ADQANAA0ADMAMgAuACYAHgAXABIADQAJAAgABAADAAIABAAEAAMAAgADAAQABAAEAAQABAAFAAsAEQAVABoAHQAsACwALQAsACkAJwAlACcAMAA1ADAALAApACYAIAAWACEAKwAyADAAMgAuACsAHQAVAO3/2v/a//b/8v/8/wIA///+//7//v/+//7//v/+//7//v/+//7//v/+//7/AQAJABMAGwAgACMAKgAtAC8ANAA4ADoANgA4ADYANAA1ADYANgAzADIAMgAyADAALAAkAB8AHAAaABUADQAEAAAA/v/+////AAABAAIAAgAEAAYABwAIAAcABwAHAAcABQACAAAAAAAAAP///f/8//z//f///wEAAwAEAAUABAADAAMAAwACAAMAAwADAAQABAACAIUAfAB0AHMAdwB1AHQAeAB5AHYAcQBqAGEAUwBEADkAMgAsACcAIgAcABgAFAAQAA4ADgAOAA4ADwATABYAGAAYABgAFQARAA0ACQAEAAAA/v///wMACQAbACkALgAxADUAOQA5ADsAQABDAEcASQBLAE4AUwBaAGAAaABtAHIAewB7AG4AXQBPADsAHwD7/+v/5//I/7T/rv+m/6f/vv+3/7j/tv/B/8P/y//L/83/4P/+/xYAQgBZAFwAVQBSAFEAUABQAFAAUABPAE4ATgA6ADcANgA1ADQANAA0ADQAMwA1ADUANQA1ADUANQA0ADQANAAzADUANQAzADAAKAAiAB0AFwAPAAgABQAEAAYABgAFAAUABQAFAAYABwAGAAYACQAOABIAFwAbAB4AMAAxADEAMAAtACsAKQAqADQAOAA2ADMAMAAxACsAIAAmADAAOwA9AEAAQgA5ADQAJwAaAPj/7v/4/wAA+f8DAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+/wYAEgAbACYAKgAqAC4AMQA0ADkAPgA+ADsAPAA+AEEAQAA/AD4AOwA1ADAALwAwAC4AKAAgAB0AGgAVAA0ABQAAAP7//v///wAAAAABAAIAAwAFAAYABgAHAAgACAAIAAYABAACAAEAAAD+//3//P/8//3///8BAAMAAwADAAIAAQABAAEAAgADAAQABAAEAAIAAACGAIMAfAB5AHwAfgCAAIMAggB9AHUAawBiAFMARQA6ADMALAAlAB8AGQATAA4ACwAJAAoACwALAA0AEAAUABcAFwAXABUAEgAOAAkABAAAAP7///8DAAoAGAAsAC8AMQA1ADgAOQA9AEEARgBJAEsATQBRAFgAXQBjAGsAdAB/AIoAhAB1AGYAVAAyABQA+v/4//P/5P/Q/9b/2//K/8j/yP/G/8D/yv/F/8//1P/Y/+b/BAAfAEwAaQBlAF8AXQBaAFcAVQBVAFIAUwBSAFIAQAA9ADkAOQA5ADgANwA3ADgANwA3ADcANgA1ADQANAA0ADQANAA0ADYANgA1ADMAMAAoACAAFgAOAAgABQAJAAkACQAIAAkACQAJAAkACAAJAA0AEAAUABcAGwAfADMAMwA1ADUANAAxAC4AKwA0ADoAOgA5ADcANgA0ACoALQA1AEEASgBJAEQAQQA6ADcALAAUAAoACgD///v/+f/9//7//v/+//7//v/+//7//v/+//7//v/+//7/AwARAB4AKgAxADMAMwAzADUAOQA+AEAAPwBAAEIASQBLAEkARQBDAEAAOwAzAC0ALQAuACgAIAAdABsAFgAOAAUA///+//7/////////AQABAAEAAwAEAAUABgAHAAgABwAHAAUABAACAAAA/v/8//v/+//8//7/AQADAAMAAgACAAEAAQACAAIAAwAFAAQAAwABAP3/hgCHAIEAfQB/AIYAiwCLAIgAgAB2AGoAXQBPAEQAOwAyACkAIgAbABQADQAIAAQAAgAFAAYABgAIAAsADwATABQAFAATABEADQAJAAQAAAD+//7/AgAKABkALgAvADEANQA4ADoAPwBFAEoASwBNAFAAVQBeAGUAawB0AH8AjgCXAIwAfgBuAFEAKQAMAAAAAQADAAoABwASABsABADU/9P/1f/T/9L/zP/J/9j/4//8/w8ALwBXAG8AaABhAGAAYABbAFgAVwBWAFcAVwBXAEUAQQA9AD8APgA9AD0APAA8ADsAOwA7ADoAOQA4ADcANwA2ADUANAA2ADgANwA2ADQALQAhABsAFAAMAAcADQAOAAwADQAMAAsACwALAAoACwAPABMAFQAZABsAHgA1ADgAOAA5ADkAOAA0ADEANAA5ADwAQQA+AD4AQAA7ADcAPQBIAE0ATwBKAEUARABBAD4AMAAlABQADQAFAPz/AgD+//7//v/+//7//v/+//7//v/+//7//v8DABEAHgAsADQAOAA6ADoAOQA5AD4AQgBBAEIAQwBJAE4AUABNAEgARwBEAD4ANgAsACsALgAnAB8AHQAbABcADwAEAP///v/+/////////wAA/////wAAAgADAAQABwAIAAgABwAGAAQAAgAAAP7//P/7//v/+//+/wEAAgACAAEAAQABAAIAAgADAAQABQAFAAMAAAD8/4IAhgCEAIIAhgCNAJEAkACNAIYAfQBvAF4AUABHAD8ANAAoACAAFwAPAAgAAgAAAAIABQAGAAYABAAFAAgADAAPABAAEAAPAAwACAAEAAAA/v/+/wEACgAbAC8ALwAyADYAOQA8AEMASgBNAE8AUwBYAF4AZwBvAHYAfwCJAJcAmQCRAIMAcABAABYAAQABAAYAFQAlAD8AQgBNADkACQDg/97/3v/W/9P/3P/m/+7/DQAoAE8AbQBwAGQAXgBeAGAAXABZAFgAWABYAFsAWQBHAEUARgBFAEQAQgBCAEAAQAA/AD8AQABAAD8APQA8ADsAOQA4ADcANgA3ADcAOQA3ADEAIgAcABcADwALABMAEgAQAA8AEAAPAA0ADQANAA4AEQAUABcAGAAZAB0ANQA6ADoAOgA5ADoAOQA3ADcAOwBAAEEAQABFAEMAQABEAEYATQBQAFIAUwBPAE8AUABNAEQANgAdAAoABQAKAAUAAAD+//7//v/+//7//v/+/wEACAD+/wYAEQAeACoANQA5ADsAPAA6ADoAPABDAEQAQwBEAEcATQBRAFEATgBLAEkARgBAADgALQAqAC0AJQAeAB0AHAAYAA8ABAD+//7//v////7//v/+//3//f/+////AQADAAcACQAJAAcABQAEAAIAAAD+//z/+//7//v//f8AAAEAAQABAAEAAgACAAMABAAFAAYABQACAP//+/98AH4AgQCGAI0AkgCSAJEAjwCJAIEAdgBlAFYATQBEADYAKQAgABYADQAFAP//AgAEAAYABgAFAAQAAgAAAAUACAALAA0ADQALAAgABAAAAP7//v///woAHAAsAC8AMgA3ADsAQABIAFEAUwBWAF0AYgBqAHEAdwB7AIQAkACYAJUAkgCBAFgAJQANAAgADQAeADIARwBWAGMAbABYADkAFQDy/+//6P/p/+//9v8VACwAUABnAHMAbgBlAGEAXwBeAGAAXABaAFoAXABgAF0ASwBKAEkARwBGAEYARQBFAEQAQwBEAEUARQBEAEIAQAA+AD0APAA7ADkAOwA8ADsAOQAzACQAHAAYABAADQAWABUAFQAUABMAEgARABEAEAAQABMAFQAXABsAHwAjADMANgA3ADgAOAA7AD0APQA8AEAARABJAEkAPgBDAEMASQBKAE8AUABRAFIAUQBRAFAATgBHADcAIwAQAAMAAQAIAAQA/v8DAAEABAAFAAYABwANABMAAgARAB0AJwAyADoAPQA9ADsAOAA5AEAARQBEAEQARgBJAE4AUQBQAEwASgBJAEYAQQA5AC4AKQAtACUAHgAdABwAFwANAAMA/v/+//7//v/+//7//v/9//3//P/9////AwAGAAgABwAFAAMAAwACAAAA/v/8//v/+//7//3///8AAAIAAwADAAMAAwAEAAYABwAGAAQAAQD+//v/eAB4AH8AiQCSAJgAlQCRAI0AhwCBAHoAbABdAFIARwA3ACoAIAAVAAwAAwACAAQABgAGAAYABQADAAIA///9/wMABwAKAAsACQAHAAMAAAD+//7///8JAB0ALQAwADIANwA9AEUATwBZAF0AYgBqAHIAeAB6AH0AggCMAJcAkgCQAI8AdwBFACAAEgAZAC4ARQBhAG0AdgCFAIgAbQBLACsAFwD6//n/9P/4/wwAJQBIAGMAeABzAG4AZwBiAF8AYABiAGQAYABhAGQAZABhAFEATwBNAEsASgBKAEoASQBJAEkASQBKAEoASQBHAEUAQwBBAEAAPwBCAEEAPgA5ADUALwAkAB0AFgATABIAGwAdACAAHwAbABcAFgAWABUAFgAZAB4AIQAkACcAKgAyADQANwA6AD4AQgBEAEUARQBFAE0ATwBSAFAARABJAE4ATgBTAFQAUwBSAFEAUABPAE4ASgA4ACYAGQADAAMADAAIAAkACwANAAoADwAQABIAGQAeAAoAHAAlAC8ANwA7AD4APQA7ADkAPwBGAEUARABFAEcASwBPAFEAUABLAEsASQBGAEAAPAA1AC8ALAAjAB4AHQAbABUACgABAP7//v/+//7//v/+//7//f/9//z//P/+/wIABAAEAAMAAgACAAIAAQAAAP7//P/7//v//P/+////AQAEAAUABQAFAAYABwAJAAkABwAEAAEA/v/8/34AfACDAIwAlACbAJkAkgCMAIYAgQB8AHEAYwBVAEkAOwAuACIAFgALAAIABAAFAAYABgAFAAUABAACAP///f/+/wQABwAIAAgABgADAAAA/v/+////CgAdAC0AMAAyADkAQgBLAFQAXwBoAHAAegCCAIIAhACFAIkAlACVAIkAfgBxAFMAMQAfACAAKABBAGEAfgCTAKUAqQCiAI4AXgA3AB4A7//w//H/8/8aADYAXAB1AHkAdQBxAGsAaABkAGUAZwBoAGcAZwBmAGQAZABYAFQAUgBQAE8ATwBOAE0ATABMAEwATQBNAEwATABMAEsASgBIAEYARwBDAD0ANwAxACwAJwAiAB0AIAAgACgALAAxADAAKQAiAB4AIAAiACUAKAAqAC0AMQA0ADcANQA2ADsAQgBIAEwATwBPAE8AUQBTAFkAXABdAFgAUQBYAFsAWwBcAFoAVwBWAFYAVABRAE0AOgAjABAADAAVABIAEQATABcAGAAZABYAHAAeACQAJwARACIALgA2ADsAPQA8ADwAOwA+AEkATABFAEUARwBJAE8AUQBRAE4ATABMAEkARgBEAD8AOQAzADAAIwAeAB0AGgASAAYAAAD+//7//v/+//7//v/+//3//f/8//z///8BAAIAAQD/////AAAAAAAA/v/9//v/+//7//v//f8AAAIABAAGAAgACQAKAAsADAALAAgABAABAP///v+JAIYAigCQAJYAmwCbAJYAkQCLAIQAfQB0AGcAWQBOAEIANQAnABgADAAFAAcACAAIAAYABQAEAAQAAgD///3//f8AAAQABgAHAAUAAwAAAP7//v8AAAoAHQAtADUANAA9AEoAUQBbAGcAdQB/AIMAgwCDAIYAigCVAJ8AlgCGAGsAVQA/ACUAHwAlADoAYgCVAK8AwwDMAMMAsQCfAIAAXQA5ACIAFQAVACIAOwBaAHcAhQCDAIAAfwB4AHAAagBoAGoAbABqAGkAaQBpAGYAZABbAFoAWQBYAFcAVgBTAFMAUgBSAFMAVABTAFMAUwBSAFIAUABQAFAATQBIAEMAPgA4ADMAMQAqADEAMwA6AD4ARgBFAEAANwAxAC8AMgA1ADkAPgBDAEcASgBKAEUAQwBHAEsAUABVAFcAVwBaAF4AYgBiAGIAYgBiAF8AaQBqAGkAaABlAGEAXwBeAFsAWABUAEQAKAAYAAsAHgAdAB4AIQAlACYAJwAoACMAKQAuAC8AGAAkADUAPQBAAEEAPgA8AD0ARwBQAE0ARgBGAEcATQBRAFMAUgBNAE0ASwBJAEcARQBBADsANgAyACQAHgAcABcADQADAP7//v/+//7//v/+//7//v/9//7//v///wEAAgABAAAA/v/+//7//v/+//3//P/7//v/+//7//v//v8BAAQACAAKAAwADQAOAA4ADAAIAAQAAQD///7/lgCSAJQAmACaAJ0AnwCeAJsAlACLAIMAewBvAGAAVgBLAD0ALQAdAA4ACQAKAAsACgAHAAUAAwACAAAA/v/9//3//f8BAAQABQAEAAIA///+//7/AAALAB0ALQA4ADYAQABQAFkAYgBuAHwAggCDAIQAhwCNAJkApwCoAJcAfgBfAEgAPgAjACEAMgBNAH4AswDSAOMA4ADVALoApgCTAHwAZQBQAEMAQQBOAGQAfwCWAJcAkQCLAIUAfAB0AHIAdABzAHAAawBnAGcAaABnAGYAXwBfAF0AXQBcAFwAVwBZAFoAWgBZAFkAWQBZAFoAWwBbAFsAXABcAFkAVQBRAE4ASQBEAD0AQgBFAEoAUwBSAF0AXABXAE4ASABHAEQATABQAFgAYABmAGYAYwBeAFoAWgBcAF8AZQBlAGQAZwBtAG8AbwBtAG4AbgBsAHYAeAB5AHsAeABzAHAAawBkAF8AWwBQADsAKwAkACwALAAtADAAMwA0ADQANAAvADQANwA4ACQAMwA5AEEARABEAEIAPgBGAFEAUgBPAEwASQBLAFAAUgBSAE8ATgBNAEsASQBIAEYAQAA8ADcAMgAjAB4AGgASAAgAAQD+//7//v/+//7//v/+//7//v8AAAEAAgACAAIAAQAAAP7//f/8//z//f/8//v/+//7//v/+//7//z/AAAFAAoADAANAA4ADwAOAAsABwAEAAIAAAD+/6YAogChAKQApgCnAKcApwCnAKIAmgCSAIgAewBtAGEAVQBEADMAIgARAAwADAANAAwACQAGAAQAAQD///7//v/+//7///8DAAQAAwABAP///v/+/wEACwAcAC0AOgBEAEoAXABjAGoAdQB+AIIAhwCLAIwAlAClAK0ApACPAHIAUQA1ACMAIwA1AFQAfQChAMIA3QDdANUAxACxAKMAmQCOAIAAcwBtAHAAewCNAJkAngCfAJkAjwCEAH0AeQB6AH0AdwBwAGoAZgBmAGcAZwBnAGIAYQBhAGEAYQBgAGEAYABiAGIAYABhAGEAYQBkAGYAZABmAGcAaABnAGQAYgBfAF0AVgBaAFkAWgBcAGMAaQBqAG4AaQBhAF4AYABhAGgAcgB7AIQAiQCJAIEAegB1AHMAcwB3AHsAfgCCAIYAhgCFAIEAfQB5AHkAdgB/AIMAhACFAIQAggB+AHgAcgBsAGkAYwBQADcALgA9AD0APwBBAEIAQQBAAD8AOwBAAEEAQAAyAD0ARABFAEgASQBIAEoATQBVAFMAUQBQAE0ATwBSAFMAUgBPAE8ATQBLAEkARwBEAD8AOwA6ADAAJAAcABQACwAEAP///v/+//7//v/+//7//v/+////AAACAAMAAwADAAEAAAD+//z/+//7//v/+//7//v/+//7//v/+//8/wEABwAMAA4ADgAPABAADgAMAAoACAAGAAMA//+5ALUAsgCzALYAuAC0ALIAswCxAKoAowCZAIwAfwBvAF0ASgA3ACUAEgANAA0ADgANAAsACQAGAAIA///+//7//v/+//7/AAACAAIAAQD///7///8DAAsAGwAtADwARwBYAGcAbgB2AIIAhwCJAJAAkACPAJgAtACnAJEAfgBrAE4AMwAiADEAUwCCALIAywDiAOUA2gDNALoAqACXAJIAiQCBAIAAgwCKAJIAmQCdAKAAnwCbAJMAiwCFAIIAfQB8AHgAcgBtAGoAawBuAG0AbABqAGkAaQBpAGoAaQBoAGgAZgBmAGkAaQBmAGYAZwBoAGgAawBwAHQAdQB0AHMAcQBxAG0AcwB0AHQAcQBxAHAAcwBxAHIAdAB8AH8AhQCOAJoApgCsAKwAqQCkAJ4AmgCWAJIAlACVAJcAmgCcAJ8AnACXAJEAjQCNAI8AlgCZAJsAmgCWAJAAjACJAIYAgwB8AHYAagBQADoAUgBPAE4ATQBNAEwASgBIAEwASwBMAEwAQABKAE8AUQBPAFMAVABWAFcAVABVAFUAUwBRAFEAVABUAFEAUQBRAE8ATABKAEcAQwA+ADsAOAAuACIAGQAOAAUAAgD+//7//v/+//7//v/+//7//v///wAAAgADAAMAAwABAP///f/7//v/+//7//v/+//7//v/+//7//v//f8DAAgADQAPAA8AEgAVABUAFQAUABEADwAMAAcAyADFAMIAwQDEAMcAxAC+AL0AugC0ALAAqgCgAI8AeABhAEwAOQAlABIADgAOAA4ADQAMAAsACAAEAAEAAAD//////v//////AgADAAIAAQAAAAAAAwALABkAKwA7AEkAYABvAHUAfQCIAI8AlQCUAJQAlgCiALIAowCEAG8AVQBJAEYAQgBSAIMAsgDOAN0A5ADnAN4AzwC+AKsAnACUAIsAhgCKAI4AlQCjALAArgCpAKcApACgAJ0AlwCUAJQAlACLAH8AeAB1AHEAcgB0AHQAcgBwAG0AbQBtAG4AbwBwAG8AbgBvAG0AaQBpAGsAbABzAHoAgACFAIcAgQCDAIIAggCBAIQAhgCGAIAAewB3AHwAggCLAJAAlACfAKkAtQDFANIA0ADLAMcAxQDBALkAtQC3ALwAvQC7ALgAtwC5ALYArwCpAKUApwCsALIAswC2ALUAsQCrAKYAoQCdAJoAlACOAIQAYgBNAF0AWwBXAFMAUABKAEoASwBNAE8AUgBUAEsAUQBUAFUAVQBUAFcAVwBWAFcAVwBWAFUAUwBUAFUAVABVAFcAVgBUAFEATQBHAEIAPQA7ADQAKAAdABIABgABAAAA/v/+//7//v/+//7//v/+//7///8AAAEAAgADAAMAAQD///3//P/7//v/+//7//v/+//7//v/+//7/wAABQALABAAFQAYABwAHgAfAB8AHwAcABkAFgASAM8AzADMAM4A0QDVANQAzgDHAL8AuQC6ALkArQCZAH8AZgBPADoAJQASAA0ADQAMAAwADAAMAAoABwAEAAEAAAD///7//v///wAAAQABAAAAAAABAAQACQAWACgAOABHAFsAcgB5AH4AhACIAIoAjgCWAKMArgCmAJoAhABrAFYAWABlAHYAiwCqAMUA2gDpAPIA7wDnANkAxACyAKUAnwCkAKQApQCqALAAtAC5ALoAuAC4ALsAtQCyALAArwCuAKwAowCVAIUAfAB7AHwAeQB4AHsAfQB9AHwAegB5AHkAeAB3AHUAdAB4AHcAcwB5AH0AhQCEAIMAhQCHAIQAhwCOAJEAjgCLAIoAigCKAIoAigCTAJsAowCrALIAtwDIANcA3gDhAOIA3wDhAOMA5ADiAOAA3gDcANoA2QDXANUA1ADOAMUAvQC6ALsAwADFAMkAzADOAM0AygDHAMUAuwCzAK4AqwCoAJMAbwBvAHAAaQBiAF0AVgBRAE4ATgBQAFQAWwBZAFkAVwBVAFUAVgBWAFYAVgBXAFYAUwBVAFcAWgBZAFoAWQBaAFoAWABVAFAASQBAAD4AOQAuACAAFwAKAAIA///+//7//v/+//7//v/+//7//v/+//7///8AAAEAAgACAAAA///+//3/+//7//v/+//7//v/+//7//v//P8FAA8AGAAfACIAJQAnACkAKQAqACsAKgAnACMAHgDTANAA0wDZAN8A5ADlAOEA1gDKAMIAxQDEALUAoACHAG0AVQA+ACcAEgANAAwACwALAAwADAAMAAoABgADAAAA/v/+//7///8AAAAAAQAAAAAAAQADAAgAEgAjADUAQwBUAG0AgQB/AH4AgACDAIgAmACjAJgAlgCLAHEAZQBoAHcAkwCjALUA0ADnAPQAAAEHAf4A8gDlANkAzADAALsAvgDBAMMAxADEAMkA0QDPAMsAyQDJAMwA0ADSANIAygDCALkArACZAI0AhwCFAIEAgACBAIIAgwCDAIMAggCAAIAAgACHAIkAiACEAIIAhwCJAIgAiACIAIcAiACGAIwAlQCaAJcAkwCSAJMAlACWAJ4AqwCvALIAugC/AMAAzwDWANkA3wDmAOwA8gDyAPYA+wD9APgA8gDwAO0A6wDnAOEA2wDTAM0AzADOANMA1wDcAN8A4QDiAOQA4wDfANoA2ADTAM8AzQDAAJQAiwCQAIYAeQBuAGcAYgBfAGAAYQBmAGsAcABtAGEAWABXAFYAVwBWAFYAVgBWAFQAVgBcAF0AXgBeAF0AXQBdAFoAWABSAEoAQAA/ADIAJAAYAA4ABAD///7//v/+//7//v/+//7//v/+//7//v/+////AAABAAIAAwACAAEAAAD+//z/+//7//v/+//7//v/+/8CAAsAFgAgACgALQAxADIANAA1ADUANwA6ADoANgAwACsA2gDbAN8A5QDsAO8A8QDvAOUA1gDOAM0AygC7AKYAjQB0AFwAQwAqABQADwANAAwADAAMAAwADAAKAAcAAgD///3//v/+/////////wAAAAAAAAEAAwAHAA8AIAAzAEAATQBiAHoAfwCBAIUAhQCMAJYAjACEAIUAegBgAFsAcgCZAMEA1QDmAPsADwEYAR0BGwEUAQgB+QDuAOcA3gDbAN0A3gDbANsA3gDlAO4A8QDyAPEA8ADxAPIA8wDvAOcA2wDOAMAAsACjAJYAjQCIAIUAgQCAAIAAgACCAIIAgwCIAIoAkgCSAJEAjwCOAI0AjQCPAI8AkACQAIgAiQCSAJsAogCiAKEAoQCjAKMApACtALgAuQC4ALsAugC5AMUAywDOANYA4wDqAPIA9QD4APoA/gABAf8A+ADzAO4A6gDpAOgA6ADmAOQA5QDrAOsA6wDxAPkA/gACAQQBAwH/AP0A+wD8APcA5gC2AKQAsQCnAJsAjgCEAH0AegB8AIIAiACNAIwAgAByAGYAWwBXAFcAVwBXAFgAVwBUAFkAXQBfAGEAYQBfAF8AXgBbAFkAVABMAEMAPgAvAB4ADwAEAAAA/v/+//7//v/+//7//v/+/////v/+//7//v///wAAAgAEAAYABgAEAAIAAQD+//v/+//7//v/+/8EAAwAEwAcACYAMAA1ADoAPgA/AEEAQgBCAEUASQBLAEgAQQA8AOcA6QDqAO0A8ADxAPIA9ADtAOIA2gDWAM8AwACrAJAAdwBeAEUAKwAWABAADwAOAA0ADAALAAsACQAFAAEA/v/9//7//v////////8AAAAAAAABAAMABgAPAB8AMQA+AEgAWABuAHwAhACJAI4AkACLAIIAewB3AG0AYABoAIQArwDXAOYA9gAOASEBIAEbARsBFgEQAQ4BCQEFAf8A/QACAQQBBAECAQIBBQEJAQwBDgENAQwBDQEPARIBEQEGAfcA5ADQAMEAtACmAJwAlgCOAIcAgwCCAIMAhACHAIkAjgCNAJEAlQCaAJoAmACUAJMAlACUAJMAlACQAJMAlwCbAJ4AoACiAKUAqACoAKgAqgC1ALsAvAC/AL0AtgC+AMYAywDUAN0A5ADuAPMA+AD9AAMBCAEKAQoBBwEDAQEBAAH+APsA+AD0APMA+AD+AAcBEgEXARkBHQEfASEBJAElASQBHwERAQAB4wDMAMwAyQC+ALIApQCcAJwAnwCjAKUAogCVAIgAfQBuAGIAXwBeAFsAWwBZAFUAVgBZAFwAXwBhAGEAYABfAF0AWwBYAFMATABEADwALwAeAAwAAAD+//7//v/+//7//v/+//////8AAAAA///+////AAABAAQABgAJAAkABwAFAAMAAAD9//v/AAAGAAwAFAAaACAAKQAzADsAPwBDAEcASgBOAFEAUgBTAFgAWwBaAFQATgDwAPQA8QDsAOwA7ADvAPMA8ADqAOYA3wDSAMIArgCUAHgAXgBFAC0AGQARAA8ADQANAAwACgAJAAcAAwD///3//f/+//7/////////AAAAAAAAAQACAAYADgAdAC8APgBHAFAAWwBmAG0AdAB7AIAAgQB9AHoAdgByAHEAfgChAMcA4gD0AAEBDwEcARcBFQEaASMBKQEuATUBMwEuATABOQE6ATcBNwE4ATkBNwEzATEBLQEtATEBOAE4AS8BJAEVAf0A5gDXAM0AwQC3AKsAnQCUAIsAhgCLAI0AjQCJAI0AkwCWAJwAoQCgAJwAmQCXAJsAmgCVAJgAlwCcAJwAmwCaAJsAmwCdAKEAowCmAKkArwC7AMMAwAC9AMEAyADOANEA1QDUANcA3wDpAPUAAQEKARMBGgEgASMBJgEmASQBHgEWAQ8BCQEGAQoBHAE3AUYBQAE2ATQBOAE/AUUBRwFDATwBMAEhARMB9wDwAPAA4QDWANAAzADMAM0AxwDAALQAnwCLAH0AbgBlAGIAYwBkAGEAWgBXAFkAXABdAGAAYABgAF8AXwBdAFsAWABSAEsARwA7AC8AHgALAAAA/v/+//7//v/+//7//v8AAAAAAQABAAEA/////wAAAgAFAAcACgALAAkABwAFAAMACQAOABQAGQAfACUAKgAuADYAPwBEAEcASgBPAFUAXABiAGMAYwBmAGoAaQBlAF4A8gD2APQA7ADnAOUA6QDuAO4A6wDpAOEA0AC+AKwAlAB3AF0ARQAuABsAEQAOAAwADAAKAAcABgAEAAEA///9//3//v/+/////////wAAAAAAAAAAAgAFAAwAGwAtADwARwBPAFYAVwBbAGMAbgB6AIQAigCJAIYAhwCNAJkAtQDXAOoA+QALARoBIgElASQBLgFAAUwBTwFYAV0BYgFrAXIBdQF3AXcBeAF9AX0BdQFuAWMBXgFdAV8BVgFIATwBLAETAfsA6wDfANIAxgC1AKgAnQCRAJMAkgCQAI8AlwCfAKMAogCjAKQApQChAKAAnwCgAJ0AnACZAJYAlgCXAJgAmwCZAJgAmQCcAKAApgCvALoAxADNANAA0ADUANsA2wDaANoA2gDbAOAA6gD7ABABHwEjASoBNAE+AUoBTgFMAU0BTAFDATMBLAEwAUEBXAFuAW8BYwFdAV8BYgFmAWcBZAFdAVQBSQE3ASABFwEOAQMB+QDzAPEA7gDsAOMA1QDFALAAmwCGAHYAawBlAGQAaQBlAGEAXwBfAF8AXwBgAGAAXwBeAF0AXABaAFYAUABLAEUAOAAtAB0ADgADAP7//v/+//7//v/+//7/AAAAAAEAAgADAAIAAgACAAMABgAJAAwADgAPABEAFQAZAB8AJgArAC8ANgA7AD4AQgBIAE0AUABSAFIAVwBhAGsAcQBzAHIAdAB3AHYAcQBrAPEA9ADzAOwA4wDdAOAA5ADjAOAA3wDXAMcAtACiAI4AdABbAEMALgAbAA8ADAAKAAgABQAEAAIAAQD///3//P/9//7//v////////8AAAAAAAAAAAEABAAKABgAKQA6AEYATwBVAFgAVQBfAHAAfwCMAJcAmwCaAJ8ApgCuAL4A2QDrAP8AFgEsATQBMAEsAToBVAFsAXoBhQGNAZUBoQGpAawBsgGyAbEBtgG0AaoBogGcAZUBjAGKAX4BcAFlAVYBPQEfAQUB8ADkANkAygC8AKwAoAClAKgApACiAKwArwCsAKsAqgCsAK0ArACkAKAAoACfAJwAnQCeAJgAkQCPAJAAkACRAJUAmgCkALEAvQDJANQA3gDoAO0A9AD5APQA8ADsAOoA5gDoAPMABgEbAS4BQAFQAWABcQGDAYsBiAGDAYMBdwFnAV8BXQFjAXABfgGEAYYBjQGNAYkBiAGJAYoBhwGBAXcBZgFXAUcBPAE2ATABIwEbAREBBwH7AOsA1gDCAKoAkwB9AHIAbwBrAGoAagBmAGUAZQBjAGEAYQBhAF8AXgBcAFsAWABUAFEASwA/ADQAKAAYAA8ABAD+//7//v/+//7//v/+/wAAAQACAAMABAAFAAYACAALAA8AFAAaACEAJwArADAANAA6AEIARwBKAE8AVABYAFsAXwBhAGIAYQBfAGIAbQB3AH4AfwB+AH8AgAB+AHkAcwDwAOwA6QDjANsA1ADTANQA0QDLAMYAvwCzAKUAlQCCAG4AWABBACwAGgAMAAoABwAEAAEAAAD///7//P/8//z//f/+//7/////////AAAAAAAAAAABAAQACAATACUAOABGAFAAVABYAFcAZAB1AIQAkgCfAKYAqQCrAK8AuQDKANoA7gAEARsBMQE7ATsBOgFTAXYBkAGaAZwBpwG6AcgBzgHPAc4BzQHOAdIB0wHPAdEB0gHKAbkBrQGcAYoBewFqAVQBPAEnARUBBgH6APEA5QDQAMEAvgC+ALkAtgC6ALgAtACvAKkApwCpAKcAoACYAJYAlQCWAJkAmQCXAJMAjgCNAIwAjwCWAKAArAC8AMsA2QDlAPAA/QAHAQoBDAEMAQgBAQH6APcA+QAFARgBKQE9AVsBeQGMAZwBqwG1AbIBowGaAZMBjQGIAYYBiAGNAZUBmgGfAagBqQGmAaMBogGoAbEBtAGpAZgBiQGBAXwBcAFkAVkBUAE+AS8BHAEGAewAzgCyAJoAhwB8AHkAeAB1AG8AaQBoAGcAZgBkAGMAYQBgAF4AXgBbAFgAVQBPAEUAOAAuACIAGAAPAAQA/v/+//7//v/+//7//v8AAAEAAgAEAAYACAALAA8AFAAaACMALgA4AEEASABOAFMAWQBiAGcAaABpAG4AcwB2AHgAeAB3AHIAbABvAHoAhACIAIgAhgCFAIYAhACAAHsA5wDhANkA0wDOAMcAwgC+ALkAsQCoAKAAmACQAIMAdABkAFMAPgArABkACwAIAAQAAAD+//3//P/7//z//P/8//3//v/+/////////wAAAAAAAAAAAQADAAcADwAfADQARgBSAFcAWwBgAGkAfgCTAKkAuAC/AL8AuwC7AMIAzwDeAPIACwEjATkBRwFQAVkBcQGUAaoBtwHAAckB2QHsAfoB9wHrAecB5gHfAdwB1wHTAc4ByQHIAcgBvQGhAYQBbQFdAU4BQAEzASkBIgEbAQsB9QDjANcAzQDEAMQAyQDAALsAtwCsAKYApQChAJYAjgCOAJIAlwCaAJgAlQCRAJAAkQCPAJMAnQCrALgAyADbAPIA/wALARYBHgEjASQBKQEqASEBGgEaAR0BIgE2AVABZwF6AY8BpAG3AccB0QHYAdABxAG8AbgBugHCAcEBwwHGAckBxwHEAcMBwwG9AbcBuAG6AbwBuQG0AbMBqgGkAZ4BkAGFAXkBawFbAUQBJgEDAd8AvgClAIwAggCFAIcAgQB6AHMAbwBrAGYAZABhAF4AXABcAF0AXQBZAFIASQA7ADEAJwAbABcADwADAP7//v/+//7//v/+/wAAAAABAAIABQAIAAwAEAAWABwAJAAvAD8ATQBZAGMAbAByAHkAggCGAIYAhQCHAIwAjwCOAI0AigCDAHwAfgCJAJIAlACUAJIAjgCMAIkAhAB+ANYA0ADFAL0AuQCzAKsAowCdAJMAiQCCAH0AeABxAGcAWgBLADoAKQAZAAsABQACAP7//P/7//v/+//8//z//P/9//7//v////////8AAAAAAAAAAAEAAwAFAAwAGQAuAEMAUABYAF8AagB5AI4ApgC9AMsA0gDRAMoAyADOANgA6wD/ABMBKgE9AVEBZAFwAYUBpQHCAdgB6wHuAe8B9wECAgQCAwIEAv8B+QH6AfIB6AHbAdABzgHOAcgBsgGaAYgBgAF3AWMBVwFPAUQBNQEkARUBCAH7APIA7ADoAOEA0wDJAMMAuQCuAKEAmACMAIoAjwCVAJkAnQCgAJ8AnQCeAKEAowCmAKsAuADJAN0A+AAQASYBOQFEAUcBTAFMAUQBPQE1ATMBMwE0AToBTQFrAYgBmwGqAb0B0AHnAfUB9gHsAegB6AHrAecB5QHrAfIB/AEDAgAC8QHoAeAB1gHaAdsB3gHdAdkB1AHRAdEB0QHHAboBsQGqAZ8BhgFmAUUBHgH3ANEAtQCgAJsAmwCYAJUAiwB/AHEAZABcAFkAVABXAFkAWQBbAF0AWABQAEMANAAqACMAGgAWAA0AAQD+//7//v/+//7//v8AAAAAAQACAAUACQAOABUAHAAkAC8APABQAGMAcQB+AIcAjgCWAJ8ApACkAKEAoQCkAKQAoACeAJwAlgCOAI4AlQCbAJ8AogCfAJgAkwCMAIIAegDHAL8AsACkAJ4AlwCPAIcAfQB0AGwAaABmAGQAYABaAE8AQQA0ACYAGAAMAAEA/v/9//z/+//7//v//P/8//z//f/+//7/////////AAAAAAAAAAAAAAEAAwAIABQAJwA+AE4AWQBiAG8AgQCWALAAygDbAOEA4gDaANgA2wDiAPEACgEqAUEBUwFsAYQBlgGqAcMB2gHwAQcCCAL/AfwB/QEHAhsCKwI5AkMCQwIwAhIC9wHlAd0B1wHNAcIBrAGfAZgBkwGOAYcBdwFkAUoBOQEtASIBGAEUAQ4BBQH4AOkA2gDTAMkAugChAJIAkQCTAJkAoQCpAKkApQCmAKwAtAC7AMAAxwDIANAA5gACAR4BOQFSAWkBeAF9AXkBeAFpAVUBSAFGAUsBUgFVAWUBhQGeAa0BvAHRAeYBBAIVAg8CEQIVAhwCHgIUAgkCCQIYAiICJwIsAioCIwIYAgAC+wEGAh0CJQIgAh4CHwIaAg4C/wHwAegB5QHaAboBjwFkAT0BGAH1ANsAywDAALgAsQCiAJAAfgBvAGMAWQBSAEwATwBVAFUAVwBZAFUATAA/ADEAJQAbABcAEQAIAP7//v/+//7//v/+//7//v8AAAEAAwAFAAoAEAAYACIALQA7AEsAYgB5AIoAlgCeAKQArAC1ALwAvwC7ALkAuQC2ALEArQCpAKMAngCcAJ0AoQCnAKwAqQCiAJsAkACDAHkAwACzAKEAkACGAIAAegByAGYAXQBYAFUAVQBUAFIATABCADYALAAhABcACwAAAPz//P/8//v/+//7//z//P/8//3//v/+/////////wAAAAAAAAAA/////wEABQAOAB4ANABHAFYAZAB1AIgAnACwAMcA3ADqAPUA/gAFAQgBDwEVAR4BLgFGAWoBiQGjAb4B3wH5AQYCEgIZAh0CIgIrAjICOgJKAlICWwJgAmECTwIyAhgCCgL6AewB3QHKAbsBsQGwAbABsgGtAZkBiAF7AWYBTgE+ATkBMAEmAR4BEgEBAfAA2wDDALEApACdAJwAnwCpAK4AsgC1ALYAtgC+AMMAxQDGAMkA1QDqAAgBKQFHAWcBhQGeAakBqgGgAZYBhwF0AWMBYQFhAWgBawF7AZYBrgG9AdMB4wH5AQYCEAIdAiQCLgI2AjECJgIiAhcCGAIlAi4CMAIwAjcCSAJGAk4CVwJhAmcCXgJPAkQCPwI+AjUCJAIWAgoC8QHOAacBgAFbATgBGQEFAe8A2wDJALIAngCKAHcAaABdAFQATABFAEYATQBPAFEAVQBTAEkAOQAtABwAGAASAAoAAQD+//7//v/+//7//v/+//7/AAABAAMABgALABIAGwAmADUARgBaAHQAjgCfAKgArgC1ALwAxQDNANEAzgDLAMkAxAC+ALgAsQCrAKgAqACnAKgArgCyAK0ApgCfAJQAiACAALcAqgCYAIQAdgBwAGsAYgBXAFAASwBJAEcARwBFAD8ANgAtACMAGwATAAoAAgD7//v/+//7//v/+//8//z//P/9//7//v////////8AAAAAAAD///7//v/+/wIACQAWACoAQABSAGIAdwCNAKEAsgDDANgA7AACARkBLQE4AUEBRAFHAUsBYgF9AaABxgHqAQ0CKwJAAkMCQAI/AkcCWQJoAmYCZgJqAnECegKDAnYCXwJIAjYCHQILAvwB9AHoAdcBywHDAc8BzQHGAcQBugGhAYEBawFiAVUBRgE7ASMBCwH1AN0AyAC3AKgAogCmAKgAqACvALkAwADFAMgA1QDdAOAA3wDjAO0ADwEzAVgBdwGYAbkB0AHcAdsBzgG9AZ8BhAGDAYcBjAGPAYwBlQGqAcYB5wH3AQ4CHAIeAikCLwI2Aj4CSgJRAkMCMAIlAigCMAJCAkcCTAJbAnECiAKZAqkCsAKiAooCcQJkAl8CXwJXAkICKAISAgAC5AHBAZ4BeAFYAUEBKAEDAecAzgC0AJsAhQByAGQAWwBXAFEARABEAEsATABOAFAATwBEADMAKQAYABIACgACAP7//v/+//7//v/+//7//v/+/wAAAQAEAAcADAATAB0AKgA7AFEAagCGAKAAsAC0ALYAvADFAM8A2ADbANgA0wDRAM0AxgC9ALMArgCuAK4ArQCuALIAswCtAKUAngCVAIoAgwCoAJ0AjQB7AGwAZABdAFQATABGAEMAQAA8ADoAOQA1AC4AJQAdABYAEQAKAAQA/v/7//v/+//7//v//P/8//z//f/+//7/////////AAAAAAAA/v/+//7//v///wUADwAgADcATgBiAHQAiQCiALkAywDfAPMACAEdATIBRAFTAV8BZgFrAYABmwG4AdUB/AEmAkcCQwI1Aj4CQQJMAmwCiwKiAq8CsAKaAoACeQJ1AmsCWQJFAi8CGwITAhUCCwL+AfEB7QHxAfEB+QH7AeYBwAGdAYsBfgFxAWABSwE1AR0BBwHwANcAwwCyAKgApwCpAKoAtQDBAMcAzQDUAOwABgETARcBIQEtATMBRwGYAckB4gHzAf4BBQIMAgIC5gHCAasBnwGPAY0BngGuAcIB1gH2AQoCEAIiAiMCMAI9AkcCSgJfAmYCWAI9AjACLgIvAi0CNQI/AkwCZAKCAqoCxALLAsUCtQKeAooCegJ1AnYCXAI7AiQCEgL+AegBzQGuAZABcQFRASkBBAHqANQAtwCcAIQAcgBlAGEAXQBXAEoASwBNAEwATABJAEMAPwAuABkAEgAKAAQA/v/+//7//v/+//7//v/+//7//v8AAAEABAAIAA4AFgAgAC8ARABdAHgAlACtALoAuQC3AL0AxwDTAN0A3wDbANUA0QDQAMoAvwCyAK0ArgCuAKwAqgCsAK4AqgCjAJ0AlQCKAIAAlQCOAIIAcwBnAF4AVQBLAEMAPwA9ADgAMgAvAC4AKwAmACAAGQATAA8ACwAGAAIA/v/7//v/+//7//v//P/8//3//f/+//7///////////////7//v/+//7//v8DAAoAFwAsAEYAXABvAIMAmwCzAMgA3ADyAAgBGwE0AVABZQFvAXYBhAGaAaoBwgHZAfoBJQI/AjQCHwIgAjACTwJ0ApUCuALPAscCpwKMAn0CeAJ2Am8CXwJOAj8COAI2AiwCIAIRAggCBQIFAgUCAQLwAdUBvgGvAZ0BhgFsAVIBOAEcAQMB6gDTAMMAuACuAKgAqQCuALMAwgDRAOMA8QAEAScBMgE6AUYBVgFfAXoB5gEeAjkCRQJIAkACLgIXAvUB1wHBAbcBsQG2AcoB5QH/ARACIAImAiYCJwIfAi4COwJGAlECXgJnAmACTwJKAkkCRwJJAkMCTAJUAmQChwKnAsACywLHArUCoQKQAoQCewJwAlcCNwIgAg0C9QHcAcYBrwGOAXABUQEnAQMB6gDUALUAmgCFAHYAbgBoAGQAXwBYAFUAUABMAEYAPwA3ADAAKwAUAAoABAAAAP7//v/+//7//v/+//7//v/+//7/AAABAAQACQAPABkAJQA3AE4AaQCDAJ0AsgC7ALsAuwC/AMcA1QDgAOAA2QDRAMwAyQDFALsAsACqAKsAqwCkAJ8AoACkAKMAnQCYAJMAiQB+AIEAfgB4AG4AYwBaAFEARgA9ADkANwAyACoAJgAlACIAHwAbABYAEQAOAAsABwAFAAQAAgD9//v/+//7//z//P/8//3//f/+//7//v/+//7//v/+//7//v/+//7/AQAGAA8AIgA+AFwAcgCFAJkAqgC9ANAA5QD+ABwBOQFSAWYBbgF0AYIBmAGyAcYB1QHtARICKQIbAggCCgIaAjgCWAJ0ApoCxQLJArYCoQKTAo8ClgKTAoUCcgJnAlsCVQJMAjsCJgIgAhYCDAIEAgAC9wHrAdUByAG4AaABgwFjAT8BIwEHAe0A2gDKALwAtACuAK8AugDGANUA5wD1AAEBFAExAR0BIQFhAZEBvQENAkICYwJ4AnoCdwJwAl8CPAIZAv8B7AHZAe8BAgINAh0CMAI+AkQCPgI1AiICGwIhAiICKgI3AkkCVQJVAlYCYAJpAm0CawJhAmYCZAJoAnYChQKYAqICnwKVAogCegJtAl8CUAJDAi0CFgICAusB0AGqAYwBcgFaATgBEwH0AOIAzACwAJoAhwB9AHgAdQByAG0AZwBfAFcATABDADkALgAkABQADgAFAAEA///+//7//v/+//7//v/+//7//v/+/wAAAQAEAAkAEAAcACoAPQBXAHIAiwCiALMAuwC8AL0AwADHANQA3gDbANAAxQC+ALkAswCtAKgApQCmAKcAoACaAJoAnQCcAJUAkACNAIYAewBvAG8AbwBoAF0AVABNAEMAOQA1ADIALQAnACIAHwAdABsAGQAWABMAEAAOAAwACgAKAAkABgADAAAA/P/8//z//P/+//7//v/+//7//v/+//7//v/+//7//v/+/wAAAwAKABkANABVAHAAhQCXAKUAsgDDANoA9wAZATIBQAFOAV4BcwGKAaABvgHYAesB7gHtAfcB9QH2AQICEwIvAk0CagKEAp0CogKiAqECngKXApMCjgKCAm4CXwJSAlYCVQJJAjkCMQIoAiACFgIOAgYCAgL3AegBzAGtAY4BbgFMAS8BEgHzANsA0wDTAM0AzQDQAN4A7gABAQkBDwELARUBFQENASMBywEeAkQCcQKRAqsCvAK5ArECpgKWAoYCaQJCAikCHwIsAjkCPQJCAjwCLwIjAh4CHgIUAgQC+wH9Af0BAgIUAhwCIwIrAjgCRQJOAlMCUwJOAkkCTgJZAloCXwJiAlwCTgJCAj4CPwI6AjECKAIXAgsC/QHeAa8BggFjAUkBLgEQAfcA4QDNALUAowCUAIkAhACCAIEAgQB7AHMAagBgAFMAQgAyACQAEgAOAAgAAgAAAP///v/+//7//v/+//7//v/+//7///8AAAEABAAJABEAHgAvAEMAXgB5AJAApQC1ALwAvQC6ALwAxADQANQAzQDBALUArACkAJ4AmwCcAJ4AoAChAJ8AmgCZAJkAlgCOAIYAhACAAHgAYQBhAGIAXgBUAE0ARgA9ADYAMQAtACgAIgAeABwAGgAZABkAFwAXABcAFgAUABIAEQARAA8ADQAKAAYAAgD///7//////////v/+//7//v/+//7//v/+//7//v8AAAIABgASACoASQBoAH4AjwCcAKgAtgDHAOAA/QAWASsBQwFeAXsBkgGkAb4B1gHgAeAB4wHlAecB8wELAhsCMQJNAmgChwKeAqYCqQKjApkCjAJ9Am0CZwJmAl0CSQJGAj4CMgIoAh4CEwIJAgAC+AHuAecB4wHYAcwBsgGUAXQBVAE7ASYBDwH3APMA8wDyAPAA9wAJARwBIAFCAUEBWwFUAUIBSQGoAWQCfgKdAsUC1QLhAuQC4ALfAtECtgKrAqACjAJsAmYCYwJdAlYCUQI8Ah4CAgLoAesB7gHbAcwBzQHJAdIB5QH2AQICBwICAvkB7AHvAfQB/gEHAg8CEwIWAhUCDgIHAg4CGAIRAggCCAIGAvcB5wHcAc0BqQF9AVIBNQEhAQkB9wDlAMwAswCiAJcAjgCKAIsAjQCQAI4AhgB9AHMAZQBXAEcAMgAQABEADAAFAAEA//////7//v/+//7//v/+//7//v/+/wAAAAABAAQACQASACAAMQBHAGIAewCQAKQAtAC7ALsAtgC2AL4AxQDCALkArwCmAJ4AlQCPAI0AkACUAJYAmACYAJgAlQCSAI8AiACAAHwAegBzAFQAUwBSAE8ASABCADsANAAwACwAKAAjAB4AHAAbABkAGQAZABoAGwAdAB0AGwAYABkAGQAYABUAEwAPAAoABgACAP////////7//v/+//7//v/+//7//v/+//7///8BAAQADgAjAEIAYgB6AIsAlwCiAKsAtADGAN0A+AATATEBUwF0AYwBnwG3AcoB1QHeAd0B3QHlAfkBFQIwAlECaAJ7Ao8CnQKrAsMCwQK6AqcCiQJtAmECWwJWAkgCQgIxAiACDAL/AfUB7AHlAdwB0wHPAcwBxgG6AaYBkQF3AVsBRAEvAR4BGgEbARoBFAEaASUBKQEvAS0BUgFiAUkBSQFYAa8BbQKeAqcCvQLwAv0CBAMBA/oC/QLyAtsC2ALEAqkCjAJ4AnICXQJWAkkCLAIAAt0BwAGyAagBnQGWAZgBoAGuAcABzQHaAdsBzwG/AawBqQG3AcMBzQHLAc0B0wHSAcgBxQHTAekB6AHkAd0B1QHHAbYBogGJAWABOQEeAQoB+QDvAOIAzgCxAJsAkACIAIUAiQCPAJUAlgCSAIsAggB0AGcAWgBNADIAEQAOAAgAAgAAAP/////+//7//v/+//7//v/+//7//v8AAAAAAQAEAAkAEwAgADIARwBfAHYAiQCcAKoAsgC0ALAArwCzALQArACiAJsAlwCVAI8AiQCIAIgAiQCKAIwAjwCTAJIAjwCNAIgAggB8AHcAcgBGAEUARAA/ADkAMwAuACoAKQAmACMAHwAcABsAGgAaABoAGwAdAB8AIQAiAB8AHQAfACAAHwAeABwAFwASAAwABwADAP/////+//7//v/+//7//v/+//7//v/+////AQAEAA0AIQBAAF8AdgCCAIkAkQCYAJ4AqwDBANoA9gAUATMBUgFtAYEBjwGbAaoBtgG+AcsB2gHnAfkBFgJCAmQCdwKBAoMChwKIAoUCgwKUAo4CeAJiAlQCQgIwAioCJAIZAvkB3wHUAdkB4AHcAdQBxAHBAb0BsQGgAY0BdwFfAUwBPQE4AUIBRgFLAUQBRQFIAUUBQwE5ATABPQE8AVMBkgE8AnwCtwLXAvEC/gIHAxEDFQMVAxcDFAP5At8CvAKdAnICVgJNAj8CJQIFAucBwgGjAYwBfwF2AWoBaAFwAYABkQGfAacBpwGoAawBqwGjAZ0BmgGYAZkBkwGXAacBrgGiAZoBnAGkAakBrwGtAasBpgGUAXUBTAElAQIB6QDUAMoAwwC7AKcAkQCCAHgAdQB4AIEAigCSAJYAlgCPAIYAeQBqAF0ASwAjABAACgADAAAA/////////v/+//7//v/+//7//v/+////AAAAAAEABAAKABMAIAAxAEYAWwBuAH4AjgCaAKMApgCkAKIApACgAJgAkACKAIkAigCJAIcAhwCFAIEAgACBAIYAjACQAI0AiwCJAIYAfwB3AHAANQA1ADUAMQArACUAIgAhACEAIAAeABwAGwAaABsAGwAaABwAHwAhACMAIwAiACIAJQAmACcAJwAmACAAGQASAAwABgACAP///v/+//7//v/+//7//v/+//7//v///wAABAAOACMAPwBZAGsAcwB2AHkAewCCAJAApwC/ANcA9QAXATQBSgFXAWIBbQGDAZYBoQG7AdcB5gH2ARACMwJXAm4CeQJ+AnQCZAJbAlgCYgJtAlwCTQI3AikCFgIDAvsB8gHUAb0BrwG0AbUBrQGwAbABsAGsAaQBmgGOAXwBZQFSAUgBSgFQAV4BawFhAVgBUgFUAVYBVQFNAXYBnwGlAeMBSQJ7Ar8C8QIPAwsD+gIAAwQD/AIHAwAD9wLeAqUCdQJLAjQCFQL0AcYBowGNAYEBdAFdAVQBTgFFATwBQAFQAWMBbQFyAXoBgQGIAZEBkwGLAX8BcQFqAWUBbQF8AYQBgQF8AXoBdwFuAWIBYAFjAWoBYwFJASMB/wDiAMkAtACnAKAAlwCIAHoAbgBoAGYAbgB6AIUAiACPAJIAjwCIAH0AbwBgADsAGAAKAAUAAQD///////////7//v/+//7//v/+//7///8AAAAAAAABAAQACgATAB8ALwBCAFQAYwBwAH0AhwCOAJAAjgCNAI8AjgCKAIUAgQB/AIAAfwCAAIMAggB8AHgAeAB8AIIAiQCHAIEAfwB+AHkAcQBrACMAJAAlACMAHwAcABoAGQAZABkAGAAYABkAGgAaABkAGQAbAB4AIQAjACQAJgAoACwALgAvADEAMAApACAAGAAQAAkABAAAAP7//v/+//7//v/+//7//v/+//7//v8AAAQADwAlAEEAVgBhAGYAaABmAGQAaAByAIYAnAC0ANQA9wAVASoBNAE7AUABUAFoAYMBowHLAewBBwIgAjwCWAJvAoYClwKSAoACbQJiAl0CYQJOAjkCKQIeAhAC9QHZAcQBqQGQAZABkQGKAYEBfQF9AYUBigGLAYgBiQGBAXgBbwFhAV8BWQFUAVoBYAFfAV0BbgF7AYEBqwHcAeEB7AExAk4CXQKdAtgC/QL7AuQC5gLeAtECzALRAtgCsAJ4Aj0CCgLiAb8BnAF7AWQBWgFTAUYBOgEsASQBHQEXAR0BMAFBAVEBWwFXAVcBXgFsAX0BggFxAWEBXwFYAVYBXAFeAVoBVgFOAUQBLgEcARQBFAEXARoBFQEBAecAzACzAJoAigCCAHwAdABoAGEAWwBdAGcAcwB3AHwAgQCGAIYAgwB8AHMAXAArAA8ACAAEAAAA///+/////v/+//7//v/+//7//v/+/wAAAAAAAAAAAQAEAAoAEwAdACwAPABLAFcAYwBtAHQAeAB4AHcAdwB5AHsAfQB9AHwAegB5AHkAewCAAIEAewB0AHQAdgB6AIAAfQB0AG4AbABrAGgAZQATABUAFgAWABUAFAATABEAEAASABMAFQAWABcAFwAWABYAGAAbAB8AIgAlACkALQAxADMANQA4ADcAMQAoAB4AFAAMAAYAAgD///7//v/+//7//v/+//7//v/+//7///8DABAAJgBCAFUAXQBdAFsAWABVAFcAXwBpAH4AmgC7ANoA9QAGAQ0BDgEUASQBQAFjAY0BuwHqAQsCJwI8AkwCXwJlAmQCWwJIAjACKAInAjICMgIdAg8CBALzAeIB1QHEAaoBlAGRAYQBbQFdAVEBTgFUAVsBYAFfAWIBYwFkAXgBgAFwAWoBZgFuAXsBeQFwAX0BkQHAAe8B7wH2ARUCMAI9AkACagKsAsUCvQKoAqcCpQKhAp4CrgKvAooCQwICAsgBmgF+AWgBVAFBATsBNgExAScBHAERAQ8BEgEVAR4BLgE9AUYBSgFJAUwBUAFHAUABPwE7AT0BOgEzATEBLQEjARoBCgH3AOoA3gDVAM4AzQDUAN8A1wDEAK0AlQB+AHIAagBlAGEAXgBaAFcAWgBnAGoAagBwAHUAewB9AHsAdgBuAEsAHAAOAAgAAwAAAP7//v////7//v/+//7//v/+//7/AAAAAAAAAAAAAAEABAAKABEAGgAoADcARQBRAFsAYwBoAGoAaQBpAGgAaABsAHAAcwB1AHYAdwB6AH0AgQCCAH4AdwB0AHUAeAB5AHQAagBiAF8AYQBiAF8ABAAHAAkACgALAAwADAALAAsADQAQABEAEgATABMAFAAVABYAGAAcACEAJAApAC4AMQAzADgAPAA8ADcALgAkABkAEAAJAAQAAQD//////v/+//7//v/+//7//v/+//7/AgAOACUAPgBPAFUAUwBKAEMAQABCAEoAWABnAIAAnwC+ANkA6gDsAOoA7AD1AAwBLgFYAZIBzQH6ARMCHgIiAiECIgIiAhkCDAICAgkCEQIkAicCIQILAv4B8gHnAeAB0gG4AZkBigFyAVcBRQE0ATIBNgE3ATwBOwE9AT0BUAF7AYYBegFyAW4BcQF/AYQBgQGOAZ4B3wHtAfYB+AH6AegB/wEpAk4CkAKtAqQCkAKMAosCgAJ5AnsCagI4AvsBwgGKAW8BWwFKAT0BLwElASIBHAEWAQ4BCAEKARABFAEXAR4BJwE4AUUBSgFEATUBHwEUARIBEAESAQcB/QD3AO0A3QDNALsAqgClAKcAoQCZAJgAoQCvAK0AoACNAHwAagBeAFgAVgBZAFoAWQBaAGAAZQBjAGcAaQBrAHAAdAB0AG8AWwAwABQADgAJAAQAAAD+//7////+//7//v/+//7//v///////v/+//7///8AAAQACQAPABgAJAAzAEEATgBXAF0AYQBiAGAAXgBcAFwAXwBkAGkAbwBzAHgAfgCCAIMAgwCBAHoAdgB2AHgAdgBwAGgAYABcAF4AXgBbAPv/+//9////AgAEAAYABwAJAAsADQAOAA8AEAASABQAFQAUABYAGgAfACIAJwAtADAAMwA5AD4APwA8ADQAKQAeABQACwAGAAIAAAD///7//v/+/wAA/v/+//7//v/+/wEACwAeADQARABIAEUAPAA2ADMANQA9AEcATABjAIIAoAC+ANMA1gDSANEA1wDnAAEBJwFdAZ0B1wH5AQoCEgIRAhACFQIVAhICFwIqAjECLgIlAhUCBwL/AfIB4QHQAb4BpwGMAXQBVwFAAS8BGQENARMBFwETARIBFAEYARkBPgFNAUkBPAFKAVMBYQFwAXcBgQGRAasBxAHIAbsBtgHVAf4BLwJWApcCqQKiApkChQJ5AmYCXQJHAisC1gGWAXUBUwFFATsBOQE3ASwBHAEOAQMB+AD6AP4AAQH/AAgBDwEYAR8BIwEnASkBMAEuAR8BFwELAfsA7QDeANEAuQCpAJkAjgB6AGsAZgBmAGcAbAB3AIYAjgCKAH4AcwBrAF8AVwBUAFUAVwBXAFoAYQBnAGIAYgBmAGgAaABqAGsAZwBVADIAGQATAA8ACwAGAAEA/////////v/+//7//v/+////AAD+//7//v/+//7///8DAAkADwAXACIAMAA/AEwAUwBXAFkAWgBYAFUAUwBTAFcAXwBmAG4AdgB7AIEAhwCHAIYAggB8AHkAeQB6AHkAdQBwAGgAYgBgAF8AXQD7//v/+//8//v//f8BAAQABwAJAAoADAAOAA8AEQATABQAEwAUABgAHAAgACUAKwAuADIAOQA/AEEAPgA3ACwAIgAYABAACQAFAAIAAQAAAAAAAAAAAP7//v/+//7//v8AAAcAFQAmADIAOAA3ADMAMQAwADIANgAyADEAPQBeAIQAogC2ALsAugC4ALwAygDnAAkBOQF2AbYB3QH5AQcCCgL9AfcB/QEKAhoCIgIrAisCHAIIAvkB7QHeAdEBxAG2AaQBigFoAUYBLgEYAf8A6wDhAN4A3wDnAO0A8gD5AAEBCAEOARsBKwEzAUcBTgFUAVoBggGDAX4BgAGMAaABxAH/ARoCQwJlAm8CaQJVAkUCOQIkAhQCAAKuAYQBaQFTAUsBPQEtAR0BFgELAf8A+AD1APAA+AACAQgBCgEJAQoBDQEWARQBDgEPARoBIgEmASABBQHhAMEArACbAIkAfQBvAGUAXQBbAFMAVQBXAF4AbAB7AHwAewB0AG4AagBhAFgAWABXAFcAWQBfAGgAZABeAF0AXQBeAF8AYQBfAE0AMgAaABUAFAASAA4ACAACAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+/wAABAAKABEAGQAiAC4APABHAE0ATwBQAFEAUQBPAE4AUQBaAGQAbAB0AHwAgACEAIkAigCGAIEAfgB9AH4AfwCAAH0AdwBvAGkAZgBkAGMA+//7//v//P/7//v//P8AAAMABgAJAAwADgAOAA8AEAARABEAEgAUABcAGwAhACYAKQAuADUAPAA/AD0ANgAuACUAHAATAAwABwADAAEAAAAAAAAAAAD+//7//v/+//7///8EAAwAFwAiACgALAAuADAAMAAvACsAJgAgAB8AMQBRAHIAiACPAI4AjgCUAKUAxQDzACoBYgGVAb8B2wHrAe0B4AHWAdsB6gH2AQECCAIRAgIC7gHZAckBtgGpAaEBlgGFAW0BTwEvAQ4B9ADdAMkAvgCzALMAvADDAMoA1gDfAOMA4ADcAOUA6wAFARkBGAEyAUsBUwFPAVkBZAGCAbkBvgG3AbcBxQHLAc8BxgG9Aa0BoAGKAXIBZQFOAT4BMwEmARQBBgH9APYA8QDwAOsA5ADfAOYA7gD2AP4AAAEBAQIBBgEHAQIBAAH+AP0ABwEFAeAAvwCiAIwAggB2AG4AYwBfAFEATQBPAE8AVQBeAGQAaQBuAHAAcABtAGoAYABdAFwAXABdAGAAaABoAF8AXABbAFkAVQBTAFIAPwAsAB0AFwAXABcAFQARAAoABAABAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v8AAAQACwATABsAIwAtADgAQgBGAEcARgBIAEsATQBRAFgAYgBrAHIAeQB/AIMAhQCIAIYAgQB+AIAAgwCEAIYAhgCCAHsAdABvAGwAbABrAPv/+//7//v/+//7//v//P8BAAYACgANAA4ADQAMAAwADAAMAAwADQAQABUAHAAgACIAJwAtADQAOAA4ADUALwAnAB4AFQAOAAgABQACAAAAAAAAAAAA/v/+//7//v/+////AgAGAAwAFAAdACUAKwAvAC4AKwAlAB8AGAAVABkAKgBGAGEAawBqAGoAcwCFAKMA0QAMAUcBewGeAa4BuAG/AcEBxAHKAdUB3AHgAdkB0AHFAbMBngGLAXsBbwFiAVYBSQE6AScBEgH6AOIAzQDDALUAqgCnAKUApgCpAKwAsQC2ALcAtAC5AMwA3ADrAPwAIwFBAUYBSAFCAT0BTAFVAVYBXAFmAXABeQF/AXUBaQFdAU8BTwFSAT4BIAEEAfgA8gDqAOEA4QDgAN8A3wDaAM4AygDSANwA5QDoAOYA6ADtAPoA/AD4APUA7QDeANUAyQCwAJ8AjgCEAH0AeAB0AGwAZABdAFsAUgBSAFQAWQBgAGYAagBuAHEAcQBtAGcAZQBjAGUAZgBuAG0AYABcAFsAWQBWAE8ARgAxACUAHAAWABcAGQAZABcAEwAMAAUAAQAAAAAAAAAAAP7//v/+//7//v/+//7//v/+//7/AAAEAAsAFAAcACQALAA2AD4AQgBCAEAAQgBGAEwAVABcAGUAbQB0AHoAfAB/AIIAhQCDAH4AfQCEAIsAjQCOAI0AiACBAHwAdwB0AHQAdQD7//v/+//8//3/+//7//v/AgAHAAsADgAOAAsACAAHAAYABQAFAAYACQAOABQAGQAcACAAJgAsADEANAAzAC4AJwAfABYADwAKAAYAAgABAAAAAAD///7//v/+////AAAAAAEAAwAHAAwAFAAeACcAKwAqACUAHwAbABQAEwAXAB4ALwBHAFMAUwBSAFcAaACIALYA7gApAVoBdgGBAYYBiwGNAY8BkwGXAZoBnAGcAZkBkwGAAWoBVwFIATkBLAEhARcBEAEJAf4A9ADmANYAxwC2AKoAnwCZAJwAnQCYAJoAnQCdAJ4AqwDHANkA6gD1AAkBHQEhAR8BFAEMAQ8BFQEeATMBQAFJAVABUwFNAUYBQQFBAUEBOQEVAdcA1wDdANcA1ADNAMsAyQDJAMEAtwC9AMQAzwDYAN4A4gDfAOAA4QDoAOYA5QDlAOAAzgDBALsApwCZAI8AiwCKAI4AkgCHAH8AcwBmAF0AXABbAGAAZwBsAHEAcwB1AHoAeAByAG8AcQBxAHUAdwBtAGIAXABaAFcAUABFACoAHgAYABUAFgAYABoAGgAYABQADAAGAAIAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+/wAABQALABMAHAAkACwANAA7AD8APwA9ADwAQABHAFAAWQBiAGwAdAB3AHYAdgB7AIAAgAB9AIAAiQCSAJUAlACSAI4AiACDAH8AfQB8AHwA+//8//3//v/+//3/+//7/wEABwAMAA8ADwALAAcABAACAAAA//8BAAQABwANABMAGAAcACEAJgAsADEAMgAtACYAHgAWABAACgAGAAMAAQAAAAAA///+//7//v///wAAAAABAAIABAAIAA4AFgAdACEAIAAdABoAGAAWABYAGgAhACwAOQBIAE8ASABMAFcAdACiANQAAwEoAUQBUQFVAVcBWgFeAVsBWQFcAV8BYgFmAWIBUQFCATcBJgERAQAB9gDwAOwA6wDrAOsA4wDUAMgAugCsAJ0AlQCUAJYAkgCOAIoAiwCMAJsAuADOANoA4gDsAPkAAgEAAfcA7wDtAPUA/gAPARsBJgEsAS4BKQEoASYBIwEmARMBzAC9AMwAzQDGAMMAvwC7ALsAtgCtAKgAtQC9AMMAzADTANIA0QDPAM8AzwDMANAA1gDbANAAxQDBALcAqAChAJ4AowCoAKUAmwCNAIAAdABtAGsAbQB1AH4AgQCCAIAAggCIAIIAfgB8AHwAfQCAAHgAbgBmAF4AWABTAEgALgAeABgAFQAUABYAGQAaABkAFwATAAwABgACAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v8AAAUADAATABsAIwAsADIANwA6ADoAOQA4ADoAQQBKAFEAWwBnAG8AcQBuAG0AcQB1AHYAeAB/AIsAlgCZAJYAlQCTAI8AiwCJAIcAhACBAP7///8AAP/////+//3/+////wYACwAOAA4ACwAHAAMAAAD9//3///8BAAUACQAPABUAGwAgACUAKgAvADAALAAlAB0AFgAQAAsABgADAAEAAAAAAP///v/+//7/AAAAAAEAAQABAAMABgALABEAFgAZABkAFwAWABUAFAAYAB8AJAApADAAOQBAAEQASQBPAGcAkgC9AOEA/wAVASQBLQEyATMBNAEuAScBJQEjASQBKAEjARIBAwH0AOsA5ADdANkA0wDNAMoAzADQAM4AwwC0AKcAngCWAJAAjgCNAIgAfwB6AHsAfgCJAJcAqgC2AL8AyQDVAOQA4gDbANMA1ADeAOQA5QDzAPgA+gD+AP8AAQH+APkA7ADLALUApwC4ALcArgC2ALoAtgCwAKwApQCfAKQArQC0ALgAvQC9ALYArQCwALMAtgC2ALcAuAC5ALYAuQC+ALsAtgC5AMAAxAC8ALEAnACHAHkAdAB2AHsAhgCPAJMAkgCRAI8AjQCJAIUAgwCBAIQAfwB3AHEAawBjAFoATQA1ACIAHAAXABQAFAAWABgAGAAYABYAEgAMAAUAAgAAAAAAAAD///7//v/+//7//v/+//7//v/+//7/AAAFAAwAFAAbACIAKgAwADMANQA1ADQANAA1ADoAQQBIAFIAXQBlAGYAZQBkAGYAaABqAHAAeQCHAJQAmQCYAJoAnACaAJgAmACWAI8AiAAAAAEAAQABAAAAAAAAAP7///8GAAoADAAMAAsABwADAAAA/P/8//3/AAAEAAcADAATABsAIAAlACoALgAvACwAJQAeABcAEQAMAAcAAwABAAAAAAD///7//v/+/wAAAQABAAEAAQADAAUACQAOABMAFQAWABYAFgAVABQAGAAgACMAJwArAC8AMgA0ADoAUABkAIQAqwDKAOMA8gD7AAUBEAEZARsBFgENAQgBAgH9APoA7QDfAM0AwgC6ALcAuQC8ALsAtQCvAKkAsACvAKcAmgCQAIkAhgCFAIUAggB8AHMAbwByAHkAgACFAIwAlACkAK8AwgDSANIA0QDPAM0AzQDSANEAywDLAM4A0gDUANMA0ADHALsApwCYAI4ApQChAKEAqQCtAKsApgCdAJcAlgCXAJgAmgCcAJkAmACSAI0AjwCUAJkAmgCdAJ4AowCqALIAvAC+AL0AvwDIANEA0ADCAKoAlACFAIEAhQCIAI4AkgCTAJIAkQCPAI0AjgCPAI4AiQCGAIEAewB2AG8AZwBYAD0AKgAgABsAFgAUABQAFAAVABUAFQATABAACgAEAAEAAAAAAAAA/v/+//7//v/+//7//v/+//7//v/+/wAABgANABQAGwAiACkALgAxADIAMQAwAC8AMAAzADcAPwBJAFMAWwBeAF4AXgBeAGAAYwBpAHIAfwCOAJYAmgChAKYApQCkAKUAnwCWAI4AAgAEAAQABAADAAQAAwABAAIABwAKAAsACwALAAgABQABAP3/+//8////AwAGAAsAEgAaACEAJgAqAC4ALwAtACYAHgAYABEADAAHAAMAAQAAAAAA/v/+//7//v8BAAEAAQABAAEAAgAFAAkADwATABUAFgAWABgAGAAXABsAHwAhACMAJQAnACgAKwAuAD0AWQBzAJcAswDJANgA5ADvAPwABAEGAQIB+QDtAOMA2gDOALkAqgCiAJ8AnACbAJsAlwCGAH4AggCNAIwAjwCOAIkAggB/AIAAgwCBAIEAewB2AHEAaABoAGsAbwB0AHwAjQCYAKwAuAC+AMEAvwC4ALMArgCqAKUAsgC7AL8AxAC/ALcAsQCeAJIAhgB/AJMAkACOAJMAlQCUAJAAiwCLAIgAhQCBAHwAcwBpAGUAZgBwAHYAewCCAIgAjwCWAJsAoACmAK0AswC9AMQAxgDGAMcAvwCxAKYAngCbAJwAmgCWAI8AjACNAI8AkACQAJIAlACVAJMAjgCIAIEAegBxAGEARAAsAB8AGgAXABYAFQATABIAEgASABEAEAANAAkAAwAAAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v8AAAUADAAUABsAIgAnAC0AMAAxAC8ALQAtAC0ALQAvADcAQQBKAFEAVwBZAFcAVwBZAF0AYgBsAHwAjACWAJ4AqACtAKwAqwCqAKUAnQCXAAUABgAGAAUABgAGAAUABAAFAAkADQAOAA4ADAAKAAcABAABAP7//P/+/wIABwAMABIAGgAhACcALQAxADAALQAmAB4AFwARAAwABwADAAEAAAAAAP7//v/+////AQACAAIAAQABAAIABQAJAA8AFAAWABYAFgAXABgAGQAbAB0AHwAgACEAIgAkACYAKQAvAEMAZQCIAJ4AsQDBAM8A2QDjAOsA7wDsAOQA1gDEALIAnwCPAIQAfAB7AHsAegB3AGUAXQBbAF8AZgB3AHsAfQB+AHsAegB7AHsAfQB/AHoAdQBvAGMAVwBYAF0AYABhAHAAewCEAI8AkQCSAJIAkwCSAIwAhwCGAIYAnACoAKYAnQCXAJIAgwB4AG4AZwCBAH0AfAB9AHoAeAB3AHUAdQBxAGwAZQBcAE8ASABEAE0AXQBkAG4AdwB/AIQAiwCRAJoAnQCfAKEApgCuALQAuAC8ALgAsgCtAKoApwChAJgAjwCKAIoAiQCKAIsAjQCOAJAAkQCPAIwAhgCAAHcAZwBJAC0AGgAWABUAFAAUABMAEgAQAA8ADwAOAA0ACwAHAAMAAQAAAAEAAAD///7//v/+//7//v/+//7//v/+//7/AAAFAAwAFAAbACEAJgArADAAMAAuAC0ALAArACkAKgAxADkAQQBIAEwATwBPAE8AUgBWAFwAaAB7AIsAlwCjAK8AsQCuAK0ArQCsAKoApQAHAAgABwAGAAcABwAGAAYACQANABEAEwASAA8ADAALAAoABwAFAAMABAAHAAsAEAAWAB0AIwAqADAAMgAwAC0AJwAfABgAEgAMAAcAAwABAAAAAAD+//7//v///wEAAgACAAEAAQACAAQACAAOABQAFwAXABYAFgAWABYAGQAbAB0AHgAgACIAJAApACwALwA1AFEAdQCIAJgAqAC3AMEAygDRANUA1QDPAMAArACWAIEAcgBrAGQAYQBgAGEAWgBNAEYARQBKAFIAVgBbAGgAcQBzAHMAdQB3AHcAdwB2AHMAbQBfAFEASABNAE4ATwBTAFsAYgBoAGsAbABzAHcAeQB2AHEAdAB5AHkAewB/AIIAgwB9AHEAZABfAF0AcQBqAGQAYwBfAFwAWgBZAFYAUABKAEgARQBBADsAOgA9AFIAVwBdAGUAagBxAHgAggCIAI0AkgCUAJUAlwCcAKMAqQClAKAAoACgAJ4AnACWAJAAjACJAIcAhgCHAIcAhgCGAIQAhACCAH8AeQBrAEoAKwAaABUAFAATABMAEwASABAADgAMAAsACwAKAAgABQACAAEAAgACAAIAAAD+//7//v/+//7//v/+//7//v/+/wAABAALABMAGgAgACYAKgAuAC8ALQAsACsAKAAmACgALAAzADsAQQBDAEYARgBIAE0AVABcAGgAeACIAJYApgCwALIAsACwALIAtAC2ALMACAAJAAgACAAIAAgACAAJAA4AEgAWABgAFgATABEAEAARABAADgANAA0ADwATABgAHQAiACgALgAxADEALgArACYAHwAYABIADAAHAAMAAQAAAAAA/v/+////AAABAAIAAgABAAEAAgADAAYACwATABcAGAAXABYAFQAUABYAGQAcAB4AIQAkACgALQAwADEAMQA5AFIAbwCDAJIAoACuALoAxADJAMcAvwCwAJ0AhgBxAGQAWwBWAFIAUgBSAE4ARQA9ADsAOwA+AD8ARgBSAGIAZQBkAGQAZABkAGcAZwBlAGIAWABLAEAAOQBBAEEAQABCAEkAVABaAFwAXABkAGUAZQBgAGUAawBrAGkAawBwAG0AZgBgAFUATABHAFcAUwBNAEoASQBEAEQARQBGAEUAQwBDAEAAOgA3ADQANABKAE4AUgBYAFoAXgBkAG0AdwCAAIYAhgCEAIQAhgCJAIsAiwCMAI4AkACMAIkAiACGAIMAgAB+AH0AfAB7AHkAdwB2AHYAcwBvAGIARgAoABkAEwAVABYAFgAVABMAEAAOAAwACgAJAAcABwAFAAMAAgABAAMABAAEAAEA/v/+//7//v/+//7//v/+//7//v8AAAQACQARABgAHwAkACgALAAtAC0ALQArACcAJQAnACsALwA2AD0AQABBAEEAQwBJAFMAXgBoAHYAhgCWAKcAsQCzALUAuAC4ALgAuQC6AAcACAAIAAkACQAIAAsADwATABcAGwAcABwAGQAXABYAGAAZABgAGAAZABoAHQAhACQAKAAtADMAMwAwACwAKAAkAB0AFwARAAwABwADAAEAAAAAAP7//////wAAAQACAAEAAQABAAEAAgAEAAkAEAAXABkAGQAYABUAEgAVABgAGwAeACIAJQApAC0AMQAyADEAMAA3AEkAYwCBAJUAowCuALcAuQC0AKoAnQCOAHkAYwBXAFIATgBMAEsASgBGADwAOAA4ADkAOAA5ADQAPABGAEwASwBMAEsASwBOAE8ATwBOAEgAPgAxACoAKQAwADQANQA5AD8AQwBHAEoATABNAE4AUgBVAFcAVgBXAFcAWgBWAFEARgA9ADQAMQBGAEAAOwA4ADoAPgBAAEIAQQBBAD4AOwA4ADQAMgAuAC0AQwBGAEsAUABUAFgAXQBhAGkAbwBxAHIAcgBzAHUAdQB1AHUAdgB2AHUAcABqAGYAZgBnAGoAagBrAGsAaQBmAGQAYQBhAFkARQAzABwAEwARABUAFwAYABcAFQATABAADQAKAAgABgAFAAQAAwACAAEAAQACAAQABAABAP7//v/+//7//v/+//7//v/+//7/AAADAAgADgAVABsAIAAkACgAKgAsAC4ALwAqACYAKQAtAC8ANAA8AEEAQQBAAEAARQBSAF4AaAB2AIYAlwCnALEAtQC4ALsAuwC5ALkAuwAHAAgACQALAA4AEAATABcAGgAeACIAIwAiACAAHQAcAB8AIQAjACQAJQAmACcAKQArAC4AMwA3ADUALwAqACYAIQAaABQADwALAAcAAwABAAAAAAAAAAAAAAAAAAAAAQABAAAAAQABAAIAAwAHAA8AFgAaABwAGwAYABUAFgAXABcAGgAeACAAIgAlACoALwAxADAAMAAxADwAWAB9AJMAogCmAKYAogCaAI0AfwBuAFgASwBIAEcASABGAEYAQAA5ADcANwA4ADYALgAjACQAJwAqACwALAAuAC8ALwA0ADoAOQA1ACwAIQAbACIAJwAqADAAMgA0ADYANgA3ADoAOwA7ADwAQQBCAEMARwBFAEEAOwA4ADEAJwAjAB8ANgA4ADYANgA4ADsAOwA6ADcANQA0ADQAMQAuACkAKAApAEAARQBHAEwAUQBWAFgAWgBfAGIAZQBlAGUAZABjAGAAXQBXAFQAUQBOAEcAQQA/AEIARQBLAE8AUQBQAEwARgBDAEIAQAApABsAEAAIAA0AEgAVABgAGAAXABUAEgAPAAwACQAGAAUAAwACAAEAAQAAAAAAAQACAAIA///+//7//v/+//7//v/+//7//v/+////AwAHAAwAEQAWABsAIAAlACgAKAAsAC8ALAApACwAMQA0ADYAPQBEAEUAQAA/AEUAUwBiAG0AdwCGAJcApQCvALMAtgC3ALYAtgC4ALoACwAPABQAGQAbABwAHQAgACMAJwAqACoAKQAoACYAJAAnACkAKwAtADAAMgAzADQANAA2ADkAOwA4ADAAKAAjAB0AFwASAA4ACgAGAAMAAQAAAAAAAQABAAAAAAD//wAAAAAAAAAAAQABAAMABwAPABgAHQAeAB4AGwAZABgAFgAUABYAGAAZABoAHAAhACkALQAuACwAKgAnADAATwBzAIQAjwCRAI8AigCBAHUAZgBNAD0AOAA5ADwAQAA/ADwANAAxADEAMAAwACwAGwAWABYAFQAVABYAFgAZABoAHAAhACIAHgAXABMAEAAXABsAIAAmACsALgAvAC4ALgAtAC0AKwApACsAKwAqACwALwAvAC0AKgAjAB8AGwAaAC8ALgAuAC8AMgAyADAALQAsACsAKgAsACsAKgAoACcAJwA/AEQARgBLAFAAVABXAFkAXQBeAGAAYABeAFoAVwBTAE4APwA6ADYAMgAtACgAJgAoACsAMAA1ADYAMwArACUAIAAhABcAEgALAAUABwANABIAFQAXABcAFgAUABEADgALAAgABQADAAIAAQABAAAA/////wAAAAD///7//v/+//7//v/+//7//v/+//7//v///wIABQAJAA4AEgAXABwAIQAkACUAKAAsACwAKwAuADQANwA5AD4ARABFAEEAQABJAFgAaQB1AH4AiQCWAKIAqwCwALIAsgCxALIAtQC3ABgAHgAkACkALAAsACsALQAuADEANQA1ADMAMwAyADEAMQAxADEANAA5AD0AQABBAD8APgBAAD8AOgAyACkAIgAcABYAEgAOAAoABgADAAEAAAAAAAEAAQAAAAAA//8AAAAAAAAAAAAAAQADAAcAEAAaAB8AIQAgAB0AGgAYABUAFAAUABQAFAAUABYAGwAgACMAJAAjACEAHQAcACcAPgBZAG8AewB5AHYAcABpAFsAQAAyACsAKwAvADcAOQA1AC8ALAAsACsAKgAnABYAEQASABEAEgASABEAEQARABEAEAAPAA4ADQAOAAsADQAPABUAHQAjACcAKQArACoAKQAoACYAJQAjACMAJQAnACUAIwAhAB8AHAAZABcAEwAgACMAJAAmACYAJQAjACMAIwAjACUAKAApACgAJwAnACQAPABCAEYASgBOAFIAVQBWAFgAWABYAFkAVwBSAEoARwBBAC8AKgAmACIAHgAbABgAFgAXABkAGQAZABQADwASAAwADgANAAkAAQAAAAYACwARABQAFgAWABUAEgAQAA0ACgAHAAUAAwABAAAAAAAAAP///////wAA///+//7//v/+//7//v/+//7//v/+//7///8BAAQABwALAA8AEwAXABsAIAAjACYAKQApACkALQAxADUAOQA9AEEAQgBCAEYAUgBgAG8AfQCGAIwAlACeAKcArgCxALAArgCvALEAsQAmAC4ANQA7AD4APQA7ADoAOQA8AEAAQQBAAEAAQAA/ADwAOAA3ADsAQwBHAEoASwBJAEcARgBFAD4ANAAqACIAHAAYABMADwAKAAYAAwABAAAAAAAAAAEAAAAAAAAA//8AAAAAAAAAAAAAAgAIABIAHQAhACIAIAAdABkAFwAVABQAEwATABIAEgASABUAFwAZABkAGQAYABYAFAAXAB8ALQBEAFwAaQBqAGgAYQBTADcAKQAjACMAKQAxADQAMQArACgAKAAnACUAIgAVAA8ADwAPABAADwAPAA8ADwAOAA4ADQAMAAsADAAMAAkADAANABMAFwAbAB8AIAAfAB4AHgAcAB0AGwAhACUAJQAjACAAHAAYABYAEgAPAAoAEwAYABsAGgAdAB4AHwAgACAAIAAhACUAJAAkACMAIwAfADYAPQBBAEUASQBLAE0ATwBRAFEAUABOAEsARgBBADsANwAkACAAHAAZABYAEwAQAA8ADgANAAwACgAIAAcA/v///wEAAAD+//7/AAAFAAkADQAQABEAEgARAA8ADQAKAAgABgAEAAEAAAD//wAA////////AAAAAP///v/+//7//v/+//7//v/+//7//v/+////AQADAAUACAAMAA8AEgAVABoAHwAjACUAJQAnACoALAAwADYAOwA/AEAAQwBMAFoAaAB0AIEAiACKAJAAmwClAK0AsACuAK0ArwCxAK8ANAA8AEMASABLAEoASABEAEMARgBKAEsATABOAE8ATQBHAEAAPwBEAEoATQBQAFIAUgBPAE4ATQBEADgALAAkAB8AGgAUAA4ACQAFAAIAAAD/////////////AAAAAP////8AAP////8AAAIACAATAB8AIwAiAB8AGgAVABQAEwASABEAEQAQAA4ADgAPABAAEQAQABEAEgARABEAEQATABgAHwA1AE4AWQBfAFwATgAzACQAIQAjACkALgAvACwAKAAlACQAIwAiACAAGgAOAA0ADQANAA0ADQANAA0ADAAMAAsACwAKAAoACgAJAAcACQALABAAFAAVABcAFgAWABYAFgAUABcAHAAgACIAHwAaABYAEwARAA0ACQAGAAsAFAAWABgAGQAbABwAHAAdAB0AHgAeAB0AHQAcABoAFwAtADQANgA6AD4AQABAAEAAQQBCAEEAPwA9ADkANQAxAC0AGwAXABYAFAASABAADwAOAA0ADAAMAAsACAD+//7//v/+//7//v/+/wEABAAGAAgACAAJAAgABwAGAAUABAADAAEAAAD///7//v/+//7//////wAAAAD///7//v/+//7//v/+//7//v/+//7//v///wEAAwAFAAcACQAMAA8AEQAVABkAHQAgACMAJAAmACYAKQAwADgAPgBAAEUAUABeAGwAdwCBAIcAigCPAJkApQCuALIAsQCxALMAtACvAEAARgBMAFAAUwBSAFAATQBMAE8AUgBUAFcAWwBbAFgAUQBJAEgATABPAFEAVQBaAFsAWgBZAFQASgA+ADEAKAAhABsAFQAOAAgAAwABAP///v/+//7//v/+//7//v//////AAD/////AAACAAcAEgAfACMAIgAcABUAEAAPAA8ADgAOAA0ADAAKAAoACwALAAwADAAMAA4ADgANAAwADAAOAA4AEwAfAC8ARABMAEYALwAkACQAJwArACwALAArACUAIwAiACAAHwAeABsADQALAAwADAAMAAwACwALAAoACgAJAAkACQAIAAgABAAIAAgACQAJAAoADQANAA4ADQAOAAsADwAPABIAFwAZABcAFgASAA4ADAAJAAQAAwASABIAFAAVABcAGAAaABoAGwAaABkAGAAYABUAFQATABEAJAAqAC4AMQAzADMANAA1ADUANQA2ADMAMgAuACsAKQAmABQAEgARABEAEQAQABAADwAOAA4ADQD+//7//v/+//7//v/+////AQADAAQABQAFAAUABAADAAEAAAAAAAAAAQABAAAA///+//7/////////AAAAAAAA/v/+//7//v/+//7//v/+//7//v/+//7///8BAAIABAAGAAgACgANABAAEgAUABgAHAAfACIAIgAhACQALAA0ADwAQQBJAFQAYABtAHgAgwCJAI4AlACbAKUAsAC4ALoAugC5ALUArgBIAEwAUQBWAFkAWABVAFMAVQBaAF0AXgBiAGUAZABgAFsAVABRAFMAVQBYAF0AYwBlAGUAYgBaAE8AQwA4AC4AJQAdABYADgAIAAMAAAD///7//v/+//7//v/+//7//v/+//7//////wAAAgAGAA0AFwAcABsAFQAOAAoACQAJAAgABwAGAAUABQAFAAYABwAIAAkACAAJAAgABwAGAAgACQAKAAkACgANABUAIgAuACcAJgAnACgAKQAqACkAKAAkACAAHwAeAB0AHAAYAAwACQALAAsADAALAAsACgAJAAkACAAIAAgABwAHAAIABgAGAAcABgAFAAcACQAIAAkABQAJAAoACwALAA0AEAARAA8ADQAKAAkACAAFAAQAEQATABMAFAATABUAFwAXABcAFgAVABQAEgARAA8ADQAMAB4AJAAnACoALAAsAC4ALgAuAC4ALgAsACoAJwAkACIAIAAPAA4ADgAPAA8ADwAQABAADwD///7//////////v//////AQACAAQABAAEAAQAAwACAAEA///+//7//v/+/wEAAwABAAAA////////AAAAAAAAAAAAAP7//v/+//7//v/+//7//v/+//7//v/+////AQACAAQABgAIAAkADAAOABAAEwAWABoAHQAfAB8AIAAjACoAMwA8AEUATwBbAGUAbwB7AIYAjwCUAJkAnwCpALQAvQDBAMAAuwC0AKwATQBQAFYAXABgAF0AWABWAFwAYwBmAGgAbABvAG0AagBmAF8AWwBcAF8AYwBoAGsAagBpAGcAXwBUAEkAPgA0ACoAIQAYAA8ACAAEAAAA///+//7//v/+//7//v/+//7//v/+//7///8BAAMABQAIAA0AEAAQAA0ACQAGAAYABQAFAAMAAgABAAEAAAABAAIABQAFAAQAAwABAAEAAgAFAAcACAAHAAYAAwACAAQADAAbACAAIgAkACUAJQAlACQAIAAdABsAGwAaABgAFgAKAAgACAAIAAkACQAIAAgACAAIAAYABQAEAAMAAwADAP//AgABAAAAAQABAAIAAgACAAQABQAHAAcACAAJAAkACgAKAAoACAAHAAYABQADAA8AEAARABEAEAASABIAEwASABIAEQAQAA8ADAALAAkACQAaACAAIgAjACUAJwAoACkAKAAoACcAJQAjACEAIAAeABsACwALAAsADAAOAA4ADwAPAAAAAQABAAIAAgABAAEAAQACAAMABAAFAAUAAwABAAAA/v/+//7//v/+//7//v8BAAQAAgAAAAAAAAAAAAAAAAAAAAAAAAD+//7//v/+//7//v/+//7//v/+//7//v///wEAAwAFAAcACAAJAAoADQAPABIAFgAaABwAHgAfACEAJQArADMAPQBJAFMAXwBqAHUAgACMAJcAnACfAKYArwC5AMAAwgDAALsAswCrAE8AVQBaAGAAYwBiAF0AXABiAGgAagBrAHAAdQB0AHMAcQBrAGYAZwBsAHEAcwByAG8AbQBtAGYAWQBNAEQAOwAxACYAGwASAAoABAABAP///v/+//7//v/+//7//v/+//7//v/+//7/AQADAAUABgAIAAoACgAIAAYABQAEAAQAAwABAAAA///+//7//v/+/wAAAAAAAP/////+////AwAGAAYABQACAAAAAAAAAAAAAwAHABYAGwAeAB4AHgAeABsAGAAWABYAFQATABEABwAGAAYABQAFAAYABQAFAAUABAABAAAA//8AAP7////+//7//v/+////AAAAAAAAAgACAAMAAwADAAQABQAGAAYABgAGAAUABAAEAAEABAANAA8ADwAPAA0ADAANAA0ADAAMAAwACwAMAAgABwAGAAgAGQAcAB8AHwAgACEAIgAjACIAIQAfAB4AHAAcABoAGQAXAAkACAAJAAwADQAOAAEAAgACAAIAAgADAAMAAgABAAIAAwAEAAQABAADAAEA/v/+//7//v/+//7//v/+////AwADAAEAAAAAAAEAAAD///////////7//v/+//7//v/+//7//v/+//7//v/+//7///8BAAMABQAHAAgACAAJAAsADgARABUAGQAbABwAHgAhACUAKgAxADoARgBSAF4AbQB5AIUAkwChAKYAqgCwALcAvQDBAMMAwgC/ALcArgBTAFgAXABfAGMAZQBkAGQAZwBqAGgAZwBuAHYAeAB4AHgAdAByAHMAdwB7AHwAfAB6AHgAdwBuAF4AUABIAEEANwAqAB4AEwALAAUAAQD///7//v/+//7//v/+//7//v/+//7//v/+/wAAAgAEAAYACAAJAAkABwAGAAUAAwADAAIAAQAAAP/////+//7///8AAAEAAQAAAP///v/+//7///8BAP///////////v/+//7//v8AAAUAFQAZABoAGgAYABUAFAATABIAEQAPAAUABAADAAQABAADAAMAAwACAAEA/v/+//7//v/+//7//v/+//7//v/+//7//v8BAAEAAgACAAIAAgACAAIAAwADAAMAAgABAAIA//8CAAMADAANAA0ACwAKAAkABwAIAAcABwAHAAcABwAGAAQABQAGABYAGgAbABwAHAAdAB4AHgAeAB0AGwAaABkAGAAWABYAFAAGAAUACQAJAAEAAQABAAEAAQACAAIAAgADAAMAAwAEAAUABAADAAEAAAD+//7//v/+//7//v/+//7///8CAAQAAQD///////////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AQADAAQABgAHAAgACQAKAA0AEAAUABcAGQAbAB0AHwAjACkAMAA4AEEATQBbAGwAewCKAJoAqACuALMAugDAAMIAxADGAMoAyQDAALQAVwBXAFgAWgBdAGIAZQBnAGkAawBoAGYAbgB5AH0AfAB8AHwAegB5AHoAfQB/AIQAhwCFAIEAdgBlAFcATgBHADoALAAgABUADAAGAAIAAAAAAAAAAAAAAP7//v/+//7//v/+//7//v/+/wAAAwAGAAgACQAIAAcABgAEAAMAAwACAAIAAQABAAEAAQACAAIAAwAFAAUABAAAAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AwARABMAFAATABEAEQAQAA8ADgAFAAQAAwADAAMAAwADAAMAAwACAAAA/v/+//7//v/+//7//v/+//7//v///wEAAgADAAMAAgACAAIAAwADAAQAAgABAAEA//////7///8AAAcABwAHAAgABwAGAAYABAAFAAUABgAGAAYABQAEAAMABAATABYAFwAZABkAGgAaABoAGgAaABkAGQAXABcAFgAUABMABgAGAAEAAgACAAIAAgACAAIAAwADAAMABAAEAAQAAwACAAEAAAD+//7//v/+//7//v/+//7//v8AAAIAAgABAP7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wEAAwAFAAcACAAJAAkACwANABAAEgAUABYAGAAbAB4AIQAoADAAOQBBAEsAWgBrAH4AkACiAK4AtAC5AMAAxQDFAMUAyQDOAM8AxAC0AFkAVgBVAFYAWQBfAGMAZABmAGoAaQBpAHIAfQCAAH4AfwCAAH0AeQB3AHkAfgCFAI0AjgCJAHwAbABgAFYATAA9AC0AIAAVAAwABgACAAAAAAAAAAAA///+//7//v/+//7//v/+//7//v/+/wAABAAHAAcABwAGAAYABQAFAAQABAAEAAQABAAFAAUABgAGAAcACAAIAAcAAwAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///w0ADQAOAA4ADgANAAsABAADAAEAAAADAAMAAwADAAMAAgAAAP7//v/+//7//v/+//7//v/+////AAABAAMABAAEAAMABAAEAAQABAAFAAMAAgABAP/////+//7//v8CAAIAAgACAAEAAgACAAMAAwADAAQABAAEAAQABAAEAAMAEgASABQAFQAVABUAFwAXABcAFwAXABYAFgAWABYAEwAQAAAAAAADAAQABAAEAAQABAAEAAQABAAEAAMAAgABAAAAAAD///7//v/+//7//v/+//7///////7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAP7//v/+//7//v/+//7//v/+//7//v/+//7///8BAAQABgAIAAkACQAKAAsADQAPABAAEQATABUAGAAbACAAJgAvADgAQQBNAFwAbgCCAJcAqACzALgAvwDFAMcAxQDFAMcAywDMAMIAsgBcAFgAVgBVAFgAXQBfAF8AYgBnAGkAawB1AH0AfwB+AIEAhACAAHkAdgB3AHsAggCMAJEAjgCAAHEAZgBaAE4APgAuACEAFgANAAYAAgAAAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+/wAAAwAEAAQABAAFAAUABQAFAAUABQAGAAYABwAIAAkACQAKAAoACQAHAAQAAQD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////CwAMAAsACgAKAAkAAgAAAP7/AAABAAIAAwADAAEA///+//7//v/+//7//v8AAAAAAQABAAIAAwAEAAQABAAEAAQABAAEAAQABAADAAMAAQAAAP///v/+//7///////7//v///////////wAAAAAAAAAAAAABAAEAAQAAAA8ADwAPABAAEAARABEAEwATABMAEwATABIAEQAQAAMAAgAAAAAAAgADAAQABAAEAAMAAwADAAMAAQD//////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AgAEAAYACQALAAsACwAMAA0ADQANAA4AEAASABQAGAAdACQALAA1AEEAUQBgAHAAhACZAKwAtwC9AMQAyQDJAMcAxwDIAMgAyAC/ALEAYABaAFYAUwBUAFcAWABaAGAAZgBpAG0AdgB8AHsAegB/AIQAggB6AHUAdgB5AH4AiACQAJAAhABzAGUAWABLADwALAAfABUADAAGAAIAAAAAAAAAAAD+//7//v/+//7//v////7//v/+//7//v/+////AAAAAAEAAgADAAQABQAFAAYABwAHAAgACAAIAAgACAAIAAcABAABAAAA/v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wcABwAGAP///v/+//7///8AAAEAAQAAAP7//v/+//7//v/+//7/AAAAAAAAAQABAAIAAgADAAMAAwADAAMAAwACAAIAAgACAAIAAQAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8KAAoACwAKAAsACwAMAA0ADgAOAA4ADQACAAAAAQAAAAEAAQABAAAAAQABAAEAAQABAAAAAAD///7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///wIABQAIAAsADQAOAA0ADQAMAAoACQALAA0ADgAPABIAGAAfACgAMwBBAFIAYgByAIMAmACtALsAwQDHAMsAyQDGAMgAygDJAMcAvACrAGAAWgBSAE4ATgBPAFAAVgBdAGQAagBwAHYAegB4AHcAewCBAIEAfAB3AHYAeQB9AIUAjgCPAIQAcQBgAFIARQA2ACgAHQAUAAwABgACAAAAAAAAAP///v/+//7//v/+//7/AAAAAP7//v/+//7//v/+//7//v/+////AAACAAMABAAEAAQABAAEAAQABAAEAAQAAwACAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/BAD+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAAAAAAAAQABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAEAAQAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/BgAHAAcABwAIAAgACAAIAAgACAD//////v/+//7///8AAAIAAQABAAAAAAAAAAAAAAAAAP/////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAADAAYACQANABAAEAAQAA8ADAAJAAgACQAKAAoACgANABMAGwAlADAAPwBRAGEAbwCAAJcArQC7AMEAxQDHAMMAvwDDAMcAxwDCALMAnwBfAFoAUwBQAE8ATQBNAFMAWgBgAGgAcABzAHYAdwB3AHsAgQCDAIAAfAB7AHwAfACDAIwAiwB/AG0AWwBNAD8AMQAlABsAEwALAAYAAgAAAAAAAAD///7//v/+//7//v///wAAAAAAAP///v/+//7//v/+//7//v/+/wAAAQACAAIAAgACAAIAAgABAAEAAQAAAAAAAAAAAAAAAAAAAP///v/+//7//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////AAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAQABAAAAAAAAAAAAAAAAAAAA///+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/wMABAAEAAUABQAFAAYA/v/+//7//v/+//7//v/+//7///8BAAEAAQAAAP///////////////////v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v8AAAEABAAHAAsAEAATABMAEgAPAA0ACQAHAAcABgAGAAcACQAPABcAIQAsADsATABbAGkAewCSAKcAtAC5ALsAvgC7ALYAuQC+AL0AtQClAJMAXgBdAFoAWABWAFIAUgBWAFgAXABmAG4AcgBzAHUAeAB+AIMAgwB/AHwAfAB8AHsAfgCFAIMAeABpAFcASAA6AC0AIgAaABIACwAGAAIAAQAAAAAAAAD+//7//v/+//7/AAAAAAAAAAAAAP///v/+//7//v/+//7///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///v/+//7//v/+//7//v/+//7//v/+//7//v///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////7//v/+//7//v/+//7//v/+//7//v8DAAMABAADAP7//v/+//7//v/+//7//v/+//7//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///+//7///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////7//v/+//7//v/+//7//v/+//7//v////7//v/+//7//v/+//7//v/+////AAABAAQACAANABEAFAAVABMAEAANAAoACAAGAAcABwAGAAYACwATAB0AKAA2AEQAUwBhAHMAiACcAKkAqwCtALIAsgCvAK8AsACtAKUAlwCJAGAAYwBhAF4AWgBVAFYAWABZAFwAZQBvAHMAcwB0AHkAgQCEAIEAegB3AHcAeQB7AHwAfQB6AHEAZABUAEQANQAoAB8AGAARAAsABgACAAEAAAAAAAAAAAD+//7///8AAAAAAAAAAAAAAAAAAAAA///+//7//v8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///+//7//v/+//7//v/+//7//v/+//7///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///7//v/+//7//v/+//7//v/+////AAD+//7//v/+//7//v8AAAAAAAAAAAAAAQAEAAgADgASABUAFgAVABIADgALAAgACAAIAAgABwAGAAcAEAAZACMALwA9AEsAWQBpAHwAjwCdAKAAoAClAKgApgCjAJ8AnQCYAIwAggBkAGgAZgBhAFsAVQBUAFUAVwBdAGcAcAB0AHQAdgB9AIMAhQCAAHkAdQB0AHgAfQB9AHkAcQBmAFsATQA+AC8AIwAbABUADwAKAAUAAgABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////+//7//v/+//7//v/+/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///7//v///wAAAAAAAAAAAAAAAAAA/v/+//7//v/+//7/AAAAAAAAAAAAAAEABAAJAA4AEgAVABcAFgATAA8ADAAJAAoACQAIAAYABgAHAAwAFQAfACsAOQBGAFIAXgBtAH8AjgCVAJgAmQCbAJsAlgCQAI4AjACEAH0AZABnAGYAYQBZAFAATQBQAFYAXwBnAG8AcwB1AHkAfwCCAH8AegB1AHMAcwB2AHoAeABzAGkAWwBNAEAANAAoAB4AFwASAA0ACQAFAAIAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///v/+//7/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///v/+//7//v/+/wAAAAAAAAAAAAABAAQACQAOABIAFAAWABUAEwAQAA0ACgALAAkACAAHAAcABwAJABEAHAAoADUAQgBLAFIAXgBuAHwAhgCOAJAAkACRAIwAhgCEAIIAfgB4AFwAXgBeAFoAVABNAEoATQBVAF4AZABrAHIAdwB8AH0AeQBzAHAAbgBtAG0AcABxAG4AaABfAFAAPwAxACgAHwAZABMADwALAAgABgADAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAgACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAIAAgACAAIAAgACAAIAAgACAAIAAQABAAEAAQABAAEAAQAAAAAAAAD///7//v/+/wAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAP////////////8BAAEAAQABAAEAAgAFAAkADQASABUAFgAVABQAEQANAAoACgAJAAgABwAGAAYABwAOABkAJAAvADsAQwBJAFMAYQBrAHYAgQCGAIYAhwCEAH8AfAB6AHcAcgBRAFIAUgBQAEwASwBKAE0AVABcAGMAagBxAHoAfQB4AG8AaABmAGQAYwBiAGQAZABgAFoAUgBEADMAJgAeABgAFAAQAA0ACgAJAAcABQADAAMAAwADAAMAAwADAAMAAwADAAMABAAEAAQABAAEAAQABAAFAAUABQAGAAYABgAHAAcABwAGAAYABgAGAAYABgAFAAUABQAFAAUABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABQAFAAYABgAHAAcABwAHAAcABwAHAAYABgAGAAUABQAEAAMAAwADAAIAAgABAAEA//////////8AAAAAAAAAAAAAAAABAAIAAgADAAQABAAEAAQABQAFAAUABQAEAAQAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAIAAgACAAIAAgACAAIAAwADAAMABAAEAAUABQAFAAUABQAGAAYABgAFAAQABAADAAMAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAMAAwADAAQABAAEAAQABAAEAAQAAwADAAIAAgABAAEAAQABAAEAAAAAAAEAAQABAAIAAQABAAEAAQABAAEAAwADAAMAAwADAAQABwAKAA8AEwAWABcAFwAUABEADQAIAAgABwAHAAYABAAEAAUACwAVAB8AKgA0AD0ARQBPAFsAZABsAHYAfAB7AHoAeQB3AHQAcgBxAG4ARwBLAEsARwBFAEUARwBMAFMAWwBiAGcAcAB4AHgAbwBkAF8AXQBcAFoAWABXAFUAUQBMAEQAOAArACEAGgAWABIADwANAAsACgAKAAgABwAHAAgACAAIAAgACAAIAAgACQAJAAkACQAJAAkACQAJAAoACwALAAwADQAOAA8AEAAQABAAEAAQABAADwAOAA0ADAAMAAsACwAKAAoACQAJAAgACAAHAAYABwAHAAgACAAIAAkACQAKAAsADAANAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAMAAsACQAIAAcABgAFAAQAAwACAAAA////////AQABAAEAAQABAAEAAgADAAQABgAHAAgACAAJAAoACgALAAsACgAKAAkABwAHAAYABgAHAAcABwAHAAcABgAGAAUABQAEAAMAAwADAAMAAwAEAAQABQAGAAgACQAKAAsADAAMAA0ADQANAA0ADAALAAoACAAGAAUABQAEAAQABAAEAAQABAAFAAUABQAFAAQABQAFAAUABQAGAAYABwAIAAkACQAJAAgABwAHAAcABgAFAAMAAgABAAEAAQABAAAAAAAAAAEAAQACAAIAAgACAAMAAwAEAAYABgAGAAcABgAHAAoADQASABUAFwAZABgAFQASAA0ABwAEAAQABAAEAAMAAwAFAAoAEwAdACYAMAA6AEUATgBZAGEAZgBvAHQAcgBwAG8AbwBuAG4AbgBrAEAARQBEAD8APAA+AEIASQBQAFcAXQBjAGwAcwBuAGEAWABUAFUAVgBUAFAATABIAEQAPwA3AC0AJQAfABoAFwAUABEAEAAPAA8ADwAOAA0ADQAOAA8AEAAPAA8ADwAQABEAEgASABIAEQARABAAEAAQABIAFAAWABcAGgAcAB0AHQAcAB0AHQAdAB0AGwAZABcAFQATABIAEQARABAADgANAAwACwAJAAoACwAMAA4ADgAPABAAEgAUABUAFwAYABkAGAAXABYAFwAXABgAGAAYABgAFgATABEADwANAAwACQAHAAUAAwABAP////8AAAEAAQABAAEAAQABAAIABAAGAAkACwAMAA0ADgAQABIAEgATABMAEwASABAADgANAAwADAANAA0ADAAKAAkACAAHAAYABAADAAMAAwADAAQABQAGAAgACgAMAA8AEgAUABUAFgAWABYAGAAYABcAFQASAA8ADQALAAoACQAJAAkACAAJAAkACgAKAAkACQAJAAgACAAJAAkACgAKAAsADQAPAA8ADwANAAwACwALAAoACAAFAAMAAgAAAAEAAQABAAEAAQABAAEAAQABAAIAAwAEAAUABgAIAAkACgAKAAoACwANABEAFAAXABgAGQAXABQAEQANAAgAAwACAAIAAgADAAQABQALABMAHAAkACwANwBDAE0AVQBbAGAAZwBrAGoAaQBpAGoAagBsAGwAaQA1ADkAOgA3ADYAOQA+AEQASgBSAFkAXwBnAGoAYgBVAE0ASgBLAE0ATABIAEMAPgA6ADUALgAmACAAHAAaABoAGAAWABUAFQAWABcAFwAWABYAGAAZABoAGQAZABkAGgAbABwAHAAbABoAGQAYABgAGQAcAB8AIQAkACgALAAtAC0ALQAuAC4ALgAtACsAJwAjAB8AHAAbABkAGAAXABUAEwARAA8ADQAOAA8AEgAVABUAFgAYABsAHQAfACEAIwAjACIAIQAgACAAIQAiACMAIwAjACEAHgAaABcAFAARAA8ACwAIAAYAAwAAAP//AAABAAEAAgACAAIAAgADAAUACAAMAA8AEQATABUAFwAZABoAHAAdAB4AHQAbABkAGAAVABQAFAATABAADgAMAAoACAAFAAMAAgABAAEAAgAEAAYACAALAA4AEgAWABoAHQAfACAAIQAiACQAJQAkACEAHgAaABcAFQATABEAEAAQAA8ADwAQABIAEQAQAA8ADgAOAA0ADQAOAA4ADwARABQAFgAXABYAFAARAA8ADwAOAAsACAAFAAIAAAABAAEAAQABAAEAAQABAAEAAQABAAIAAwAFAAcACgALAAsACwAMAA0ADwASABUAFwAXABYAFAASAA4ADAAJAAQAAQABAAIAAwAEAAgADQAUABwAJAArADUAQgBMAFEAVgBcAGEAYwBjAGQAZABlAGUAZQBnAGcAJwAqACwALgAwADQAOgBAAEcATwBWAFoAXABaAFMASgBGAEQAQwBEAEMAQAA7ADcAMwAuACgAIwAgAB0AHAAdAB4AHQAdAB0AHwAhACIAIQAhACMAJgAmACUAJAAkACQAJAAmACYAJQAkACMAIgAjACUAKAArAC4AMQA2ADoAPgBAAEIARABEAEIAPwA7ADQALgAqACgAJQAiACAAHwAdABsAGAAVABMAEwAVABkAHQAeAB4AIQAkACYAKQArAC0ALgAtACsAKQApACsALQAuAC4ALgAtACkAJQAgABsAGAAUABAADAAJAAYAAwAAAAAAAQABAAEAAgACAAIAAwAGAAkADgASABUAGQAcAB4AIQAkACYAKAApACoAKAAmACMAIAAeABwAGQAUABAADgALAAgABAABAP///v/+/wAAAgAFAAkADgASABYAHAAhACYAKQArACwALQAwADIAMgAwACsAJwAkACIAHwAcABoAGQAZABoAGwAcABsAGAAWABQAEwATABMAEwATABQAFwAaABwAHgAeABsAGAAVABMAEgAPAAoABQABAAEAAQACAAIAAQABAAIAAwADAAMAAgACAAIAAwAGAAgACQAKAAoACwAMAA4AEAASABQAFAATABEADgAMAAsACQAGAAQAAwADAAUACAAMABAAFQAcACQAKwA0AD4ARgBMAFMAWwBeAF0AXABcAFsAXABcAFsAXQBjAB0AHgAiACYAKQAvADYAPgBGAE0ATwBOAEwASABEAEIAQQBAAEAAPwA8ADkANQAyAC4AKAAkACIAIgAgACAAIQAiACMAJQAnACkALQAvAC4ALgAwADIAMwAyADIAMQAvAC4ALQAtAC0ALQAsAC0AMAAxADMANQA5AD4AQwBJAE0AUgBYAFsAWgBXAFIASgBBADsAOAA1ADEALAAqACgAJwAkACAAHQAaABkAGwAgACUAJwAmACcAKwAvADMANwA5ADkANwA1ADMANAA2ADkAOgA6ADkAOAA0AC8AKQAkAB4AGgAVABIADwAMAAgABAABAAEAAQABAAIAAwAEAAQABgAKAA8AFAAYAB0AIgAlACkALQAxADMANQA2ADQAMQAuACsAKAAkAB4AFwASAA8ADAAHAAIA/v/+//7//v/+////AgAIAA8AFQAbACIAKQAvADMANQA2ADgAPAA/AEAAPwA7ADYAMwAvACwAKQAnACcAJwAoACgAKAAmACIAHgAbABoAGgAaABkAGQAZABwAHwAjACUAJAAgAB0AGgAZABYAEgAMAAUAAQABAAIAAgACAAEAAQACAAQABQAFAAQABAAEAAUABQAGAAYABgAGAAcACAAJAAsADQAOAA8ADgAMAAsACgAKAAkACAAHAAYABwAJAA0AEAATABcAHAAiACkALwA2AD4ARgBPAFcAWABWAFUAVABUAFUAVABRAFMAWQAWABkAHgAiACYALAA0ADsAQgBGAEUAQwBAADwAOgA6ADsAPAA9AD0AOgA2ADEALgApACMAIAAgACIAIgAiACQAJwAqAC0AMAA0ADoAPQA8ADwAPgA/AD4APgA+AD0AOwA5ADUAMQAxADEAMgA1ADgAOgA7AD4AQgBHAE0AVQBbAGMAbABvAG0AaQBiAFcATQBIAEYAQgA8ADcANQAzADAALgAqACUAIgAhACQAKAAtAC8ALgAuADMAOgA+AEQARwBFAEEAPAA7AD0AQABDAEQARABDAEEAPQA4ADIALAAmACEAHQAaABcAFAAPAAoABgADAAIAAgADAAQABQAGAAcACgAPABQAGAAeACUAKgAvADQAOQA8AD4APwA9ADkANQAxAC4AKQAhABgAEgANAAkAAwD9//3//f/9//3//f/+/wEABgAPABYAHgAnADAANwA8AD8AQABDAEcASgBOAE8ASwBHAEQAQAA8ADgANwA3ADkAOQA4ADYAMwAuACkAJAAiACEAIQAgAB4AHgAgACQAKQArACkAJQAhAB8AHQAZABMADAAFAAEAAgACAAIAAQABAAIAAwAFAAYABwAGAAcACAAIAAcABwAGAAUAAgABAAEAAgAEAAUABwAIAAgACAAHAAgACQAJAAoACgAKAAsADQARABQAFwAZABsAHwAkACkALgA3AEAARwBLAEwASwBMAE4AUABRAE4ASwBMAFEAEwAXABsAHwAjACkAMAA1ADgAOgA7ADsAOgA3ADQAMwA0ADYAOAA6ADgAMgAuACkAJQAgAB0AHQAeAB8AIQAlACkALQAxADYAPABDAEgASgBLAEwASwBJAEgARgBEAEMAQAA8ADcANAA0ADUAOQA9AEAAQgBFAEkATwBXAF8AaAByAHwAggB/AHkAbwBjAFkAVQBTAE4ARgBBAD8APQA6ADgAMwAuACoAKwAtADAANAA2ADcAOAA9AEMASQBPAFIATwBKAEUAQwBFAEcASQBJAEkARwBFAEMAPwA5ADMALwArACcAJQAiAB8AGQASAA0ACQAFAAQABQAFAAUABgAGAAkADQARABUAHAAkACwAMwA5AD8AQwBFAEUARAA/ADoANAAvACgAIAAWAA8ACgADAPz//P/8//z//P/8//z//f8AAAQADAAVAB8AKwA0ADwAQwBIAEsATQBRAFUAWgBdAFsAWgBXAFIATABJAEcASABJAEkASABGAEEAOwA0AC4AKgApACcAJQAjACIAJAAoACwALgAtACoAJwAkACAAGgATAAsAAwABAAEAAQAAAAAAAAABAAMABQAHAAgACAAIAAkACQAJAAgABgAEAAIAAQAAAP///v/9//7///8BAAMABAAGAAgACgAMAA4ADwAPABEAFQAYABoAGgAbAB0AIAAiACYALwA3ADwAPwBAAEEAQwBGAEkASgBJAEgASABMABIAFQAZABsAHwAkACoALgAvADAAMwA1ADUAMgAuACwALgAwADIANAAyAC0AKAAjAB8AHAAaABkAGQAcACAAJAAnACsAMAA2AD4ASABQAFUAVwBWAFQAVABRAE4ASQBEAEEAQAA+ADoAOAA6AD4AQQBFAEkATABSAFoAYwBsAHUAfgCKAJEAjgCHAHwAbgBkAGEAXwBZAE4ASABGAEUAQwA/ADsANgA0ADUANwA4ADsAPgBCAEQASABNAFIAVwBZAFcAUQBMAEoASgBKAEsASgBIAEcASABIAEUAQAA7ADgANwA2ADMALwAqACQAHQAYABMADQAKAAcABgAFAAUABAAHAAoADQASABkAIgAqADEAOABAAEYASQBKAEcAQQA8ADYAMAAmABwAEwAMAAUA/P/8//z//P/8//z//P/8//z///8DAAcAEgAeACsANQA+AEcATQBSAFQAWABeAGQAaABpAGkAZQBgAFwAWQBWAFYAVwBYAFgAVgBPAEcAPwA3ADEALwAtACoAJwAmACcAKwAvADEAMgAwACwAKAAjABwAEwAKAAEA/////wAA//////7/AAADAAUABwAIAAgACAAJAAkACQAIAAYABAACAAIAAQD///7//P/8//v//P///wIABgAJAAwADwASABUAFgAYABoAHAAcABsAGwAcABsAGwAfACcALAAwADQANgA3ADkAPAA+AEAAQQBBAEIARgAQABIAFQAXABsAIAAkACcAKQAqACwALgAtACwAKQAnACgAKgArACwALAAnACEAHAAZABgAFgAVABUAGQAdACAAIwAoACwAMwA8AEgAUwBZAFwAWgBYAFgAVgBSAEwARQBCAEIAQQA+ADwAPQBAAEMARwBLAE8AWABhAGwAdwCAAIgAkwCZAJUAjwCGAHkAbwBrAGkAYgBYAE8ASwBKAEgARgBDAEAAPgA9AD8AQgBFAEkATgBSAFUAWQBdAF4AXABZAFQATwBNAE4ATQBKAEcARQBGAEkASgBKAEgARQBDAEMAQwA/ADsANwAxACoAJQAfABkAEwANAAgABAACAAMABQAIAAoADgAVAB0AJAArADQAPABEAEoATABIAEEAOwA1AC4AIwAYAA8ABwD///z//P/8//z//P/8//z//P/8////AgADAAwAGQAmADMAPgBGAE0AUgBWAFwAYgBpAG4AcgByAG4AaQBmAGQAYQBgAGMAZgBoAGMAWwBSAEkAQAA6ADYAMgAuACwALAAsAC4AMwA2ADYANAAwACsAJQAdABQACgAAAP7//v///wAA/////wAAAwAFAAYACAAIAAgACQAKAAoACQAHAAQAAgACAAEAAAD+//z/+//7//v//P8BAAYADAAQABQAGAAdAB8AIAAhACEAIAAeAB0AGwAXABYAGgAgACMAJgApACwALgAwADMANQA3ADgAOQA6AD8ADwAQABEAFQAYABsAHgAgACIAJAAlACUAJQAkACMAIgAiACMAJAAlACQAIQAcABgAFQATABIAEgASABMAFgAaAB4AIwAmACwANQBDAE8AVgBZAFgAVwBXAFYAUgBMAEcARABDAEIAPwA9AD4AQABCAEgATQBSAFoAZQBwAHsAhACNAJYAmQCUAI8AiQB/AHcAcABsAGgAYABYAFEATQBMAEwASwBHAEUARABGAEwAUQBUAFkAYABlAGgAZgBhAFoAVQBTAE8ATgBOAEwASABDAEEAQgBFAEcASQBMAE0ATABLAEsASQBHAEYAQgA8ADYALwAnAB8AFgANAAcABAADAAQABQAHAAoAEAAXAB0AJgAwADoAQgBIAEoARwBAADgAMQAqACAAFAAJAAAA+//7//v/+//7//v/+//7//z//v///wEAAQAGABIAHwAvADsAQwBKAFAAVgBfAGcAbgBzAHYAdgBzAG8AbABsAGoAaABqAG8AcABqAGEAWABPAEgAQwA+ADgAMgAwADEAMQAyADUANwA4ADYAMQAsACcAHwAWAAwAAAD+//7///8BAAEAAQACAAQABgAHAAcACAAIAAoADAAMAAsACAAFAAMAAgACAAEA///9//z/+//7//v/AAAHAA4AFQAZAB0AIwAnACgAJwAnACUAIgAfABsAFgAUABgAHAAeAB8AIAAhACQAKAAqAC0AMAAyADMANQA7AA4ADwAQABMAFAAWABcAGQAbAB0AHgAdABwAHAAcABsAGwAcAB0AHQAcABsAGAAVABIADwAPAA8ADgANAA8AEgAWABoAHgAjAC0AOQBFAE0AUQBTAFMAVABUAFEATQBJAEYAQwBCAD8APQA/AEEARABNAFQAVwBcAGcAcgB7AIUAjgCUAJQAjwCMAIcAfwB4AHEAbABoAGQAXQBVAE8ATgBQAE8ATABJAEgASwBRAFgAXABiAGwAcwByAGsAYgBZAFQAUgBPAE0ASwBIAEUAQQA+ADwAPAA+AEIASQBPAFEAUQBTAFUAVgBXAFUAUABLAEQAOAAsACAAFQANAAgABQADAAMABQAIAA0AEgAZACIALAA1AD0AQwBFAEIAPAA1AC0AJQAcABEABQD7//v/+//7//v/+//7//v//P///////////wAAAAALABkAKQA1AD4ASABQAFsAZgBvAHQAdwB5AHcAdAByAHAAcQBwAGsAaQBuAHEAawBjAFsAVABOAEoARgBAADkANgA2ADYANQA2ADcAOAA4ADQALwApACAAFgANAAMAAAD//wAAAgAEAAQABAAFAAYABgAGAAYABwAJAAwADQAMAAkABQADAAMABAADAAEAAAD///z/+//7/wAACAARABgAHQAiACgAKwArACoAKgAqACcAIwAdABgAFwAZABsAGgAZABkAGQAcAB8AIgAmACoALgAxADQAOwANAA4ADwAPABAAEQARABIAEwAVABUAFQAUABMAEwASABIAEwAUABQAFQAVABQAEgAOAAwACwALAAkACAAJAAsADQAQABUAHAAkAC8AOgBCAEgASQBLAE4AUQBPAEsASABGAEEAQAA9ADsAPABAAEcAUQBXAFgAWgBkAG8AeACCAIkAigCIAIQAggB+AHgAcgBtAGoAZgBiAFwAVABOAE4AUABQAE0ASgBKAEwAUgBZAF8AZwBzAHYAcgBqAGMAXQBXAFQATgBKAEcAQwBBAD4AOQA1ADIAMwA3AEEASwBQAFYAXABhAGQAZwBoAGQAYABYAEoAPAAuACAAFAAMAAcABAAEAAUACAAMABAAFgAdACUALQA0ADoAOwA6ADUALwApACEAFwAMAAAA+//7//v/+//7//v/+//9////AAAAAP///v/+//7/BAASACAALQA4AEMAUABdAGgAcAB1AHgAegB5AHUAcgBwAHEAcABqAGcAawBvAGwAZABeAFgAUwBOAEoARwBBADsAOgA6ADgANwA1ADUANgA1ADAAKQAgABcADwAFAAIAAQAAAAMABgAHAAcABgAGAAYABQAFAAYACQAKAAsACwAJAAYABQAFAAUABAADAAIAAAD9//v//P8DAAsAFAAbACIAKAAuAC8ALgAtAC4ALgArACYAIAAcABsAGwAZABcAFQAUABMAFAAYABwAIQAnAC0AMQA2AD4ADAAMAAwACgAKAAoACgAKAAoACgALAAoACgAJAAgABwAHAAkACwANAA8ADwAOAAwACgAIAAcABgAFAAUABQAFAAYACAAOABUAHwApADIAOgA+AD8AQABFAEgARwBFAEQAQgBAAEAAPgA6ADoAQQBKAFEAVABWAFkAYABpAHEAeAB7AHgAdABzAHIAbwBrAGUAYwBkAGIAXQBXAE8ASQBLAE8AUQBOAEsATQBQAFQAWwBiAGsAdAB1AG8AaABlAGIAXgBZAFEASQBDAD8APAA4ADMALwAsACwALgA2AEIATQBYAGQAawBwAHcAfAB5AHMAaQBZAEoAOwAqABwAEgAMAAgABwAIAAoACwAOABMAGQAeACQAKgAwADEAMAAuACsAJQAcABEABgD8//v/+//7//v//P/9//7////////////9//z/+//7//3/CgAXACQAMAA7AEgAVwBjAGsAcQB4AHwAewB3AHMAbgBtAGwAaABoAGwAbQBqAGQAXABXAFMATwBMAEsARgBAAD4APwA8ADgANQAzADIAMQAuACgAIAAYABEABwADAAMAAwAFAAgACgAJAAgABgAFAAQABAAGAAgACQAKAAoACAAHAAYABgAGAAUAAwACAAEA/v/7/wAABwAPABcAHwAnAC8AMwAzADIAMgA0ADMALwApACQAIAAeABsAFwAUABIAEAAPAA8AEwAaACAAKAAwADUAPABFAAoACQAHAAUABAADAAIAAQACAAIAAwADAAIAAAD+//3//v8AAAMABgAIAAkACQAHAAUAAwAFAAYABwAHAAYABAACAAIACAAQABsAJQAuADUAOAA5ADoAPQBAAEEAQQA/AD4APwA/AD4APQA+AEUATQBRAFQAVgBYAF4AYwBlAGYAZgBjAF4AWwBaAFgAVgBUAFUAWABYAFQATgBHAEQARgBMAE8ATgBOAFEAVQBZAGEAaQBwAHUAdABuAGgAZwBmAGIAXQBVAEsAQwA+ADkANAAwACwAKwAqACoAMQA8AEoAWQBnAHAAeACEAI0AjACEAHgAaQBZAEcANAAkABkAEgANAAsADAAMAAwADQARABUAGAAcACIAJwApACkAKAAlAB8AFgALAAAA/f/7//v/+//7//z//v///////v/+//3/+//7//v/+//7/wIADwAbACcAMwBAAE8AXABmAHAAegB/AH4AeQByAGwAaABkAGMAZwBqAGkAZgBgAFcAUwBQAE4ATQBMAEkARgBFAEQAPgA4ADYAMwAvACwAKwAmAB8AGAARAAcABAAEAAQABwAJAAsACwAKAAgABgAFAAUABwAIAAgACAAJAAkACQAIAAcABgAFAAMAAQAAAP//AAAGAA0AFAAaACIALAA0ADkAOQA5ADoAOwA4ADQALgAnACMAHwAcABgAFAARAA4ADAANABEAGQAhACsANgA8AEMATQAJAAkACAAGAAUAAgAAAAAAAQABAAEAAQAAAP///v/9//3//P/9////AQADAAIAAwAEAAUABgAGAAcABwAGAAQAAgAAAAMACwAWACIAKwAzADcANwA4ADoAPAA9AD0AOgA5ADsAPAA9AEEARQBJAE4AUgBUAFUAVwBaAFsAWABSAE4ATABJAEYARABCAEIAQwBFAEcASABHAEIAPwA9AD8ARABKAEwATwBTAFkAYQBrAHMAdgB2AHMAcABtAGwAagBkAF4AVgBLAEIAPAA2ADAALAApACoAKwAsADEAOwBHAFcAZwByAH0AjQCZAJcAkACHAHkAaQBWAEEAMAAiABgAEgAPAA8ADgANAA0ADwASABQAFgAbAB8AIQAgACAAHQAXAA8ABAACAAAA/f/8//v/+//8//3//f/9//7//f/8//v/+//7//v/+//7/wcAEwAfACsAOQBIAFYAYgBuAHkAfwB/AHoAcABpAGQAXwBdAGAAYgBgAF4AWQBRAE0ATABLAEwATQBNAEwATABIAEAAOAA2ADQALwArACkAJAAcABUADgAFAAMAAwAFAAcACgALAAsACwAKAAgABwAHAAgABwAHAAgACgALAAoACQAIAAYABQADAAEA//8BAAgADgAVABwAIQApADIAOgBBAEIAQgBEAEMAPgA4ADIALAAmACIAHgAaABYAEgAOAA0ADgATABsAJAAwADsAQwBJAFIACgAKAAkACAAGAAMAAAAAAAEAAQAAAP///v/+//7//v///////v///wEAAgAEAAUABgAGAAYABgAGAAYABQADAAIAAAAAAAgAEgAeACgAMgA3ADcANwA4ADoAOwA6ADcANwA5ADsAPgBFAEkASwBOAFAAUQBSAFQAVQBRAEoAQQA7ADgANgA0ADMAMgAyADMAMwA0ADcANwA1ADQANQA4ADwAQQBHAE0AUwBcAGcAcgB6AHwAeQB2AHYAdgB0AG4AZgBgAFYASwBDADwANQAvACoAKAAqAC0ALgAyADoARABTAGUAdACCAJEAnACaAJUAkgCHAHUAYgBOADwALQAhABkAFQATABAADgANAA0ADgAPABEAFAAYABgAGAAXABUADwAIAAQAAwACAP///f/7//v/+//8//3//f/9//z/+//7//v/+//7//v/+/8AAAoAFgAhAC8AQABOAFoAZwBzAHsAfQB5AHEAawBmAF8AWgBXAFUAUwBTAFAASQBGAEYARgBJAE0ATwBQAE4ASQBAADkANgA0AC8AKwAnACEAGQARAAoAAgACAAQABgAJAAsACwAKAAsACwAKAAgACAAIAAcABgAIAAoACwALAAkACAAFAAQAAwABAAEACQARABgAIAAmACwAMwA6AEEASABLAEwATQBKAEUAPwA5ADIAKgAkAB8AHQAaABYAEgAQABIAGAAgACoANwBDAEoAUABXAAoACgAKAAkACAAEAAEAAAAAAAAA/v/+//7//f/9//7/AAAAAAAAAAACAAMABQAHAAgACAAHAAYABgAGAAUAAwACAAAAAAAEAA8AGwAlAC4ANAA2ADYANgA5ADwAPAA7AD0APwBBAEYASgBMAEwATQBNAE0ATwBQAE4ARgA9ADQALAAoACUAIwAjACQAJQAlACMAIwAlACcAKAAoACsALwA0ADkAQABJAFMAXgBqAHMAeAB7AHsAfAB/AH8AewBzAGsAZQBdAFMASwBEADsAMgAuAC0AMAAxADAAMgA5AEMAUABhAHMAgQCOAJYAlgCUAJYAjQB8AGgAVgBGADgALAAjAB0AGAATAA8ADQALAAsACwAMABAAEwATABIAEQAOAAgABQAEAAMAAQD+//v/+//7//v/+//8//z//P/7//v/+//7//v/+//7//v/+/8CAA0AGAAmADcARgBRAF0AawB2AHoAeQB2AHIAawBiAFkAUQBIAEUARwBHAEMAQABAAEEARgBLAE0ATQBLAEUAPgA5ADUAMgAuACkAJAAdABYADgAHAAAAAQAEAAgACwAMAAsACgALAAsACgAJAAkACAAHAAYACAAKAAwACwAKAAgABQADAAMABAAMABMAHAAkACoALgA0ADsAQgBJAE8AUwBVAFQAUQBNAEcAQAA6ADAAJwAjACIAIAAbABYAFQAYAB8AKAAzAD4ASwBUAFgAXQAKAAoACgAKAAkABQABAP////////7//v////7//f/+/wAAAQABAAEAAgADAAUABwAIAAkACQAIAAcABgAFAAMAAQD///7/AgAOABoAIwArADEANQA3ADgAPABBAEMARABJAE0AUABSAFMAUgBPAE4ATgBNAEwASQBEADsAMAAnACAAGgAWABUAFQAWABgAGAAVABUAFgAZABsAHQAgACYALAAzADwARgBQAFsAZQBtAHIAdgB7AIMAigCIAIIAewB0AG8AaABgAFcATgBCADgANQA3ADkANwA0ADYAPgBFAE0AWgBrAHoAhgCOAJAAkQCSAIsAegBoAFkATABAADQAKgAiABsAFQARAA4ACwAJAAgACQANABAAEAAOAAwACAADAAMAAgABAAAA/f/7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/8GABMAIgAzAEIATQBYAGYAcwB4AHcAdgB0AGsAXwBWAEwAQAA5ADkAPAA7ADoAOQA7AEEARwBKAEkARgBAADsAOAA1ADEAKwAlACAAGQASAAsAAwD//wEABAAHAAoACgAJAAkACQAJAAkACQAJAAgABwAGAAcACgAMAAsACgAHAAUAAwAHABEAGQAgACgAMAA0ADUAOQBBAEoAUQBWAFoAWgBYAFYAUwBNAEYAQAA3AC8AKgApACYAIQAdAB4AIgApADMAPQBFAFAAWQBcAF8ACgAKAAoACgAIAAQAAQD///////8AAAAAAAD///7///8AAAEAAgACAAMAAwAEAAcACAAJAAoACgAJAAcABgADAP///f/9/wEADgAZACIAKQAvADYAOgA8AEEASQBOAFIAWABfAGAAYABfAFwAVwBTAFEATQBGAD8AOQAwACYAHQAUAA0ACgAJAAgACQAJAAkABwAIAAoADQAPABIAFwAdACQALQA4AEIASwBUAF0AZQBsAHMAfACJAJEAjgCHAIEAfgB7AHYAbgBkAFkASwBBAD8AQgBFAEMAQABDAEgASwBNAFUAZAB1AIEAiQCNAI4AiwCBAHIAYwBXAEwAQQA3ACwAIwAcABcAEgAOAAsACAAHAAgADAAOAA8ADAAIAAIAAQABAAEAAQABAP//+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/AwARACEAMgBAAE0AVwBiAG0AcwBxAG4AagBiAFgATgBCADYALgAtADAAMwAzADMANQA6AEEARQBEAEIAPgA7ADkANgAxACoAIgAcABUADwAHAAEA//8BAAMABQAHAAcABwAHAAYABgAHAAgACAAGAAYABgAHAAgACwALAAoACAAFAAoAEwAeACgAMQA4AD8AQgA+AD8ARgBPAFYAXABfAF0AWwBZAFYAUQBLAEUAPwA3ADMAMQAtACcAJgAqAC8ANAA7AEMASABQAFcAWgBdAAoACgAKAAkABwADAAEAAAAAAAEAAQACAAEAAAD/////AAABAAIAAgACAAIABAAGAAgACAAJAAkACQAIAAYABAAAAP3//P8CAA4AGAAgACcALwA3ADwAQQBJAFQAXABiAGoAcgByAHEAcABsAGMAWQBSAEkAPgA1AC0AJQAbABIACAABAP7//P/8//v/+//7//v//P///wMABQAIAA4AFQAcACYAMgA+AEcATwBYAGEAawB0AH4AigCTAJEAjACJAIgAhgCBAHsAcgBnAFsAUgBQAFMAVQBUAFIAVABXAFkAWABbAGcAdgCAAIYAigCKAIIAdgBpAF0AUgBHAD4ANQArACIAHQAZABQADgAKAAcABwAJAAwADgANAAoABQACAAEAAAABAAIAAgAAAP3/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7/wIAEAAfAC0APABLAFcAXgBlAGoAaABjAF4AWQBQAEQANwAtACgAJgApAC0ALgAtAC8ANAA6AD4APgA9ADwAOwA7ADgAMQAoACAAGgATAAwABgAAAAAAAQACAAMABAAEAAQAAwACAAMAAwAFAAYABAAEAAUABwAIAAoACwALAAsAEQAYACEALAA2AD8ASABRAFUATwBMAE0AUgBYAGAAYwBiAGEAYQBeAFkAUwBOAEcAQQA7ADcAMQAsAC0AMwA7AEEARABHAEoATABQAFUAWgAKAAkABwAGAAQAAgABAAAAAAACAAIAAgABAAAA////////AAABAAIAAgABAAIABAAGAAcACAAJAAoACgAIAAQAAQD+//3/BQAQABkAHwAlAC0ANAA8AEYAUwBfAGkAbwB4AIMAhgCGAIUAfQBuAF8AUQBDADcALAAiABgADwAGAP3/+//7//v/+//7//v/+//7//v/+//8//3///8FAAwAFQAgAC0AOwBFAEwAUwBdAGoAdQB+AIoAkgCRAJAAkACRAI8AiwCFAH4AdgBtAGcAZQBnAGoAaQBmAGUAaABsAGwAawBxAHoAgQCEAIYAggB4AG0AYgBZAE0AQQA5ADIAKQAiAB4AGgAVAA8ACwAIAAcACQALAAwACwAHAAMAAgABAAEAAgACAAIAAQD+//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+/8CAA8AGwAoADcASABXAF4AYwBnAGUAXwBaAFQASgA9ADAAKAAkACQAJgApACgAJgAoACwAMAAzADYANgA3ADoAOwA3AC8AJQAeABgAEgALAAUAAQAAAAEAAgACAAIAAQABAP///v///wAAAQABAAEAAgAEAAYACQAKAAsAEQAZACAAJwAwADsAQwBLAFQAYABlAGIAXABXAFYAWgBgAGYAaABrAGoAZwBkAF8AWQBSAEoAQgA6ADMALwAxADkARABKAEoASwBMAEwATABRAFYACgAIAAYABAACAAEAAAD/////AAABAAAAAAAAAP/////+//7//v8AAAEAAAABAAMABQAGAAcACAAJAAoACAAFAAIA///+/wgAEgAbACEAJgAtADQAPQBJAFcAZABtAHYAggCQAJcAlgCUAIoAdwBjAFEAQQAyACUAGQANAAUAAwD///z/+//7//v/+//7//v/+//7//v/+//7//z//f8GABAAHAAqADgAQwBJAE4AWQBnAHIAfQCIAI0AjACNAJAAkwCUAJQAkQCKAIMAfQB5AHkAewB9AHwAdgB0AHkAfQB9AHsAfQCAAIIAgwB/AHcAbQBlAF4AVABJADwANAAuACcAIQAdABkAFQAQAAwACAAHAAgACgALAAkABQADAAIAAQACAAIAAgACAAEA/v/7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/AgAOABoAJgA2AEkAWABfAGQAaABnAGAAWABQAEcAPAAyACkAIwAjACYAKAAlACEAIwAlACYAKQAsAC8AMwA3ADkANAArACEAGgAVAA8ACQADAAEAAAABAAIAAQAAAP///f/8//z//f/+//3//v///wAAAgAFAAgACgARABsAJQAuADUAPQBHAFAAVwBgAGoAcABvAGoAYwBeAFwAXwBnAG8AcgBxAG8AbwBrAGUAXQBTAEgAPgA2ADQANwA/AEoAUQBQAE4ATgBPAE4ATgBQAAkABwAFAAMAAQAAAAAA///+///////+//7//v/+//3//P/7//v//f8AAAAAAAACAAQABAAFAAYABwAIAAcABQADAAEAAwANABUAHQAkACsAMgA6AEQATwBdAGkAcwB8AIkAlgCaAJkAmACPAHsAZQBQAD0ALAAdABAABwAGAAUAAgAAAAAA/v/8//v/+//7//v/+//7//v/+//7//3/BAAOABoAKAA2AEAASABOAFgAZQBxAHwAggCDAIMAhQCKAI8AlACaAJsAmACTAI4AiwCIAIcAiQCJAIQAgwCHAIoAiACHAIkAiQCHAIQAewBvAGUAYABZAE4AQwA4ADAAKgAkACAAGwAWABMAEAAMAAgABwAIAAoACwAIAAUAAwACAAEAAgACAAIAAgABAP7/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7////DAAaACYANABGAFQAWgBdAGAAYABbAFMATABFAEEAOQAvACgAJgAoACoAKAAlACMAIgAhACQAJwAtADMANwA2ADEAKAAfABgAEQALAAcAAgAAAP///////////v/9//z/+//7//v/+//7//z//f///wIABQAIAAwAGQAlADEAPABDAEkAUgBbAGUAbgB2AHsAewB5AHMAawBjAGIAaQByAHgAeQB4AHgAdABuAGYAWwBRAEYAOwA3ADsAQQBLAFUAVQBRAFAAUQBPAEoARwAHAAUAAwACAAAAAAAAAP///v/+//3/+//7//v/+//7//v/+//7//v//v//////AQACAAIAAwAEAAQABQAFAAQAAwABAAgAEgAaACEAKgA0ADwARABOAFkAZwB1AIAAiQCSAJgAlgCWAJYAjQB5AGIASwA3ACUAFAAIAAgACAAIAAYABQAEAAIAAAD9//v/+//7//v/+//7//v//P/+/wQADwAbACgANQA/AEgAUQBcAGgAcwB6AHwAfQB/AIIAhwCOAJYAnQCjAKUAowCeAJcAjwCLAIwAjgCPAJIAlACUAJMAlQCXAJUAkACHAHwAbQBiAFwAUwBIAD0ANQAuACYAIAAdABkAFQASAA8ADAAJAAkACQALAAsACAAGAAQAAwACAAIAAgACAAMAAQD///v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//9/woAGAAjADAAPwBLAE8AUQBUAFUAUwBOAEkARQBDAD4ANQAvACwAKwArACsAKQAlACAAHwAiACcALwA1ADcANAAvACcAHwAWAA8ACQAFAAEAAAD9//z//P/8//z/+//7//v/+//7//v/+//7//7/AQAEAAcACQARAB8ALQA7AEgAUQBWAF0AZwBxAHsAggCHAIoAigCFAHsAcQBsAG8AdgB9AIEAgAB9AHgAcwBsAGMAWwBPAEMAPQA9AEIASwBVAFYAUgBQAFAATABFAEIABQADAAEAAAAAAAAAAAAAAP///P/7//v/+//7//v/+//7//v/+//7//3//f/9//7//////wAAAQACAAMAAwACAAEAAAALABUAHgAnADEAPABGAE4AVwBjAHAAfgCJAJIAmQCZAJQAkwCSAIgAdQBdAEUAMAAdAA0ABwAIAAkACgAKAAgABwAFAAIAAAD+//7//P/7//v/+//9////AAAIABMAHwAsADgAQwBNAFYAYQBtAHcAewB9AH8AggCEAIkAkQCZAKAApgCrAKkAoACWAI4AigCMAI8AlQCcAJ4AnwChAKUApACgAJgAjAB9AG4AYwBZAE8AQwA6ADIAKgAiAB0AGgAYABUAEgAQAA4ADAAMAAwADAALAAgABgAEAAMAAgACAAMAAwADAAEA///8//v/+//7//v//P/8//v/+//7//v/+//7//v/+//7//v//f8JABYAIQAsADYAPgBCAEcASwBPAE8ASwBGAEYARQA/ADcAMwAwACwAKgArACgAIwAfAB4AIwAqADEANgA2ADMALQAlAB0AFQAOAAkABQABAP7//P/7//v/+//7//v/+//7//v/+//7//v/+////wMABgAJAAwAFgAjADIAQgBQAFoAYQBpAHAAeACBAIgAjACSAJQAkgCKAIAAeQB5AHwAgwCHAIcAggB7AHcAcwBsAGQAXABRAEkARABFAE0AVwBYAFMAUQBNAEcAQgBBAAMAAQAAAP///////wAAAAD+//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v//P/9//7/AAABAAAA///9/wEADQAXACEAKwA1AEAASwBUAF4AagB2AIEAigCTAJwAmwCTAI8AjQCDAHEAWQBAACoAGAAIAAcABwAJAAsACwAJAAcABQADAAEAAAD///7//P/7//3/AAACAAUADgAaACYAMgA/AE4AWwBiAGoAcwB7AH0AgACCAIIAggCGAI8AlQCbAKIApwCkAJkAjwCKAIkAigCOAJUAnAChAKUAqwCuAKsApgCfAJEAfgBuAGIAVgBJAD8ANgAuACYAHwAbABkAGAAXABUAEwAQAA8ADgANAA4ADAAIAAYABQADAAIAAgADAAMAAgABAP///f/8//z//f///wAAAQD///z/+//7//v/+//7//v/+//7//7/CgAVACAAKQAvADQAOQA/AEQASABJAEcARQBGAEcAQQA4ADQAMgArACgAKQAoACQAIAAhACYALQAyADYANgAyACwAJAAdABYAEAAKAAYAAQD8//v/+//7//v/+//7//v/+//7//v/+//7//3/AAADAAYACQANABkAJwA1AEUAUwBeAGcAbwB1AHwAhQCLAI0AkQCVAJUAkgCMAIUAgwCEAIgAjACNAIoAhQCDAIIAfQB0AG0AZQBbAFMATwBUAFsAXABZAFYAUABIAEIAQwACAAAA//////////////7//f/7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//8//7//v/+//z/+/8DAA4AGAAiACwANAA+AEsAVQBgAGwAdwCBAIsAlgCeAJwAkgCLAIcAfQBqAFEAOQAkABMACAAIAAgACQAKAAsACQAHAAYABAACAAAA///+//3//f/+/wEABgANABYAIgAvADsASABZAGgAcQB2AHsAfwCBAIIAgwCBAH4AggCKAJAAlQCdAKIAngCTAIsAhwCGAIcAiwCQAJYAmwChAKkArQCrAKkAowCUAIAAbgBfAFEARAA6ADIAKgAjAB8AHAAaABkAGQAYABYAEwASABAAEAAPAA0ACQAHAAcABQADAAMAAwACAAEAAQD///7///8AAAIAAwAEAAQAAwAAAP3/+//7//v/+//7//v/+/8AAAsAFQAeACYALAAwADUAOgA+AEEAQgBDAEMARwBKAEQAOQA0ADEAKgAmACgAKgAoACYAJwArAC8AMwA2ADUAMQArACUAHwAZABIADAAIAAMA/f/7//v/+//7//v/+//7//v/+//7//v/+//9/wEABAAHAAkADQAYACYANABDAFIAXgBnAG8AdAB7AIUAiwCPAJMAlgCWAJYAlgCTAJAAjgCPAJEAlQCVAJQAlQCVAJAAhQB8AHQAawBkAF0AXABgAGEAYABdAFYATgBKAEsABAABAP/////+//7//v/9//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v//P/8//z//P/7//v/BQAQABoAJAAsADMAPgBKAFUAYABrAHcAggCKAJQAmwCZAJEAiQCBAHMAXgBGADAAHgAQAAgACAAJAAkACQAKAAgABwAGAAQAAQD+//3//v/+//7///8GAA8AFgAeACsAOQBFAFAAXwBvAHsAgQCDAIIAggCCAIIAfgB9AIIAiACNAJQAmwCeAJkAkACKAIcAhQCGAIkAjQCQAJIAlwCgAKYAqACoAKEAkQB9AG0AXQBOAEIANwAvACgAIwAgAB8AHQAcABsAGwAZABcAFgAUABQAEwAPAAsACQAIAAcABQADAAIAAQABAAAA/////wAAAwAEAAUABQAGAAUAAwAAAP3/+//7//v/+//7//v/AAALABQAHAAlACsALwAzADgAOwA9AD4AQABBAEYASwBHAD0ANQAxACsAKAApAC0ALQAsAC0AMQAzADQANgA2ADEAKwAlACEAGgATAA4ACgAFAP//+//7//v//P/8//v/+//7//v/+//7//v//f8BAAQABwAIAAoAEwAgAC4APgBNAFoAZABsAHEAeACBAIkAkQCYAJ0AngCgAKIAoQCdAJkAmgCdAKEAoQCfAJ8AnwCaAJEAiAB+AHYAcQBrAGUAZQBnAGcAYwBeAFsAWQBaAAoABAD///3//P/8//z//P/7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//9/wgAEQAaACQALQA1AD8ASQBUAF4AaQB1AH8AhACKAJIAlACQAIkAfQBrAFQAPQApABoADgAHAAgACAAIAAgACQAIAAYABQAEAAAA/f/7//3///8CAAgAEAAZAB8AJwA0AEMATgBXAGQAdACBAIoAiwCGAIEAfwB9AHoAegCAAIYAiwCTAJoAmACRAIsAiQCJAIkAiQCLAIwAiwCKAI4AlgCdAKAAngCVAIUAcwBnAFwAUABEADgALwApACUAIwAjACIAIAAfAB8AHwAdABsAGgAZABcAEwAPAAwACgAJAAYAAwACAAEAAQABAAAA//8BAAQABQAFAAYABwAHAAQAAQD+//z//P/8//v/+//7////CQARABkAIgAqAC4AMQA1ADoAPAA+AEAAQABFAEsASwBFAD4AOAA0ADAAMAAyADMANAA2ADgANwA2ADYANAAwACsAJgAhABsAFgAQAAwABgABAP7//P/8//3//v/9//v/+//7//v/+//7//z/AAADAAYABgAGAAwAGAAmADUARABRAFsAZABuAHUAfACFAI8AmQCgAKYAqwCvAK0ApwCjAKcArACuAKsApwClAKMAngCZAJIAiACBAH0AdQBvAG4AbQBpAGQAYwBlAGUAaAAQAAsABAD9//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//z//P/8//v/+//7//v/+//7//v//v8IABAAGQAjAC0ANgA/AEcATwBaAGYAcgB6AH0AgQCIAI0AigCDAHcAYwBMADcAJgAZAA0ABgAGAAYABgAHAAgABwAFAAQAAwAAAPz/+/8AAAcADQATABsAIgAoADAAPABKAFUAXgBsAH0AigCTAJMAiwCBAH0AegB2AHUAegCCAIkAkACUAJEAiACDAIQAhwCLAI0AjgCMAIkAhwCKAJAAlACUAI8AhwB6AGoAYgBcAFQASAA8ADIALAApACgAKAAmACQAJAAlACUAIwAiACAAHwAcABcAFAARAA4ACAAHAAQAAgABAAEAAQABAAAAAQAEAAYABgAHAAgABwAFAAIA///+//7//f/8//v/+//+/wYADgAVAB4AJgAqAC4ANAA7AD4AQQBDAEUASwBRAFQAUwBNAEYAQAA8ADsAOgA7AD0AQAA+ADsAOAA2ADQAMAArACcAIgAdABkAEwAOAAgABQADAAEA/v/+///////8//v/+//7//v/+//8/wAAAgAEAAQAAgAFABAAHQArADkARwBRAFoAZQBwAHkAgQCLAJQAngCmAK8AtgC1ALAArQCxALcAtwC1ALMArwCpAKAAmwCXAJAAjQCIAIAAegB4AHUAbgBmAGQAZgBpAG8AFQARAAoAAwD8//v/+//7//z/+//7//v/+//7//v/+//7//v/+//7//v/+//7//z//P/7//v/+//7//v/+//7//7/BgAPABcAIQArADQAPQBEAE0AWQBlAHAAdgB4AHoAfgCAAH0AdwBrAFgAQwAxACQAGAAMAAMAAwAEAAQABQAGAAUABAADAAIA///9/wIACQAQABcAHgAlACsAMAA4AEUAUABaAGUAdACFAJIAmQCYAI4AggB8AHYAcQBvAHIAewCDAIkAjQCLAIQAgACCAIUAiACKAIwAiwCHAIUAhgCKAIwAiwCGAIAAdgBqAGIAXgBXAEsAQAA4ADMALwAtACsAKQApACoAKwArACoAKQAoACUAIQAcABkAFgARAAoABgAEAAMAAgABAAAAAAAAAAIABAAHAAgACQAJAAcABQACAAAA///+//3//P/7//v///8FAAwAEgAaACEAJgAqADMAPABBAEQASQBOAFUAXgBjAGMAXgBXAE8ASgBIAEYARQBHAEgAQwA9ADsAOgA2ADEALAAnACQAHwAbABUAEAANAAoACQAHAAQAAAAAAP///v/7//v/+//7//v//f8AAAIAAwACAAAA//8KABYAIgAvAD8ASgBRAFwAagB1AH0AhgCQAJsApACsALUAuAC1ALIAtQC7ALwAuwC8ALgArACgAJsAmQCWAJYAlACOAIgAgwB+AHUAawBmAGYAaQBxABsAFwARAAoAAwD8//v//P/8//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+////wcADwAXAB8AJwAvADcAPwBJAFcAZABtAHEAcABwAHEAbwBsAGkAXgBOAD0ALwAiABYADAADAAEAAQACAAIAAwADAAIAAQAAAAEABQALABIAGgAiACkALwA0ADkAQgBOAFYAXQBpAHgAiACUAJcAlACKAH8AeAByAGwAagBsAHIAeAB9AIMAhQCEAIQAhgCGAIQAhQCJAIoAhgCAAH8AgQCEAIUAhACAAHkAbwBnAGEAVwBLAEIAPQA6ADYAMwAvACwALgAwADEAMgAxADAALgAqACQAIAAdABkAFAAMAAQAAwADAAIAAQAAAAAAAAACAAQABwAKAAsACQAGAAQAAgAAAAAA///+//3/+//8/wIABwAMABEAFwAdACIAJwAxADsAQQBFAE0AVgBhAGwAcQBxAG8AaQBgAFoAVgBSAE4ATQBMAEcAQgBBAD4AOQAzACwAJgAiACAAHAAXABQAEgAQAA4ADAAIAAMAAQAAAAAA/v/8//v//P/9/wAAAgADAAMAAgD///3/BQAQABoAJgA2AEMASwBVAGQAcAB3AIAAjACZAKAApQCtALIAswC0ALkAvwDBAMEAwgC8AK4AoQCcAJkAmQCbAJ0AmgCVAI4AhQB4AG0AaQBoAGwAcwAfAB0AFwAQAAkAAgD8//3//P/7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//z/AgAIAA8AFgAdACMAKQAwADgAQgBPAFsAYwBlAGMAYgBgAFwAWgBZAFIARgA5ACwAIAAWAA0ABgD///7//////wAAAQABAAAAAwAJAA4AEwAbACQAKwAxADcAPgBEAE0AVwBcAGEAawB4AIcAkACQAIwAgwB6AHMAbQBoAGUAZgBqAGwAcQB6AIEAhwCMAI0AiACCAIIAhgCHAIEAewB4AHoAfgCEAIcAhQB+AHMAagBgAFMARwBAAD8APwA7ADYAMQAuADAAMgA1ADcANwA1ADIALAAmACQAIgAcABYADwAGAAQABQAEAAIAAAAAAAAAAwAEAAYACQAKAAkABgADAAIAAAAAAP/////+//v/AAAHAA0AEAASABQAGQAfACUALwA5AD8ARgBQAFwAaAB0AHsAfQB7AHYAcABrAGUAXQBWAFQAUgBMAEgARgBBADoAMgAqACMAHwAeABwAGQAWABUAEwARAA8ADAAHAAMAAwACAAEAAQAAAP//AAACAAQABAADAAIAAAD+/wIACgATAB4ALQA7AEMATABaAGcAbwB2AIEAjwCYAJwAowCpAK8AtQC8AMIAxADEAMUAvgCwAKEAmQCWAJYAmwCgAJ4AmACSAIYAeABvAGoAaQBuAHYAIQAhABwAFQAOAAcAAAD+//3//P/8//3//P/7//v/+//8//3//P/7//v/+//7//v/+//7//v/+//7//v/+//+/wQACgAPABQAGgAfACUAKgAxADoAQwBLAFEAUwBRAE8ATQBKAEoASwBHAD8ANAApAB8AFwAQAAoAAwD9//z//f/+/wAAAgAGAAsAEAAUABkAIAAqADAANgA+AEYATQBXAGAAZABmAGwAdgCAAIYAhgCEAH8AdgBtAGYAXgBaAFwAYgBlAGsAdwCCAIoAkQCRAIoAgwCBAIEAfwB8AHkAdwB4AH0AhQCKAIoAggB2AGoAXgBPAEQAPwA/AD8APQA4ADMAMQAxADIANgA5ADoAOQA1ADAAKwArACoAJAAdABUADAAGAAcABgAEAAIAAQACAAMABAAGAAgACQAIAAUAAgABAAAA/////////////wcADwAUABUAFAATABcAHgAnADEAOwBCAEsAVgBhAG0AdwB/AIMAhACBAHwAdgBvAGYAYABcAFUATQBJAEUAPwA3ADAAJwAfABwAGwAbABgAFgAVABQAEwASAA8ACwAGAAYABAAEAAQABAADAAIAAgADAAMAAQAAAAAA//8AAAYADgAXACQAMgA6AEEATQBaAGIAZwBvAHwAiQCRAJkAoACmAK8AuAC+AL8AvwDAALsArgCgAJgAlACTAJkAnwCdAJgAkACCAHQAbQBpAGcAbAB0ACQAJAAfABgAEgANAAYA///+//3//f///wAA////////AAAAAP///P/7//v/+//7//v/+//7//v/+//7//z///8EAAkADgAUABgAHQAiACYALQA1ADsAPwBDAEQAQgBAAD4APAA/AEIAPwA4AC8AJgAeABkAEwAOAAkABAAAAP//AAAEAAkADQARABYAGgAdACMALAAzADoAQwBLAFQAXgBmAGgAaABrAHEAdgB4AHoAewB5AHEAaQBgAFMATABQAFsAYQBnAHIAfgCGAIwAiwCFAH8AfQB8AHoAeQB5AHkAewCAAIcAjACMAIQAeABqAFsATQBDAD0APAA9ADwAOQA3ADQAMgAzADgAPAA8ADsAOQA2ADMAMwA0ADAAKAAdABMACgAKAAkABgAEAAMAAwADAAUABgAHAAgABwAEAAAA///+//7///8AAAEABwAPABcAGwAbABcAFQAZACEAKgA0AD8ASABUAF8AZwBxAHsAgwCIAIoAiACDAHsAcwBsAGgAXwBSAEkAQwA/ADgAMgArACMAHAAZABgAGAAXABYAFAAUABQAEwARAA0ACAAIAAcABgAHAAcABgADAAEAAQAAAP7//v///////v8DAAoAEgAeACkAMQA4AEIASwBSAFYAXABoAHYAgwCOAJUAnAClAK4AtQC0ALIAswCxAKcAnQCWAJQAlQCbAJ8AnACUAIoAfABvAGgAZQBjAGcAbgAoACcAIgAbABYAEQAJAP///v/+////AQACAAMAAwADAAMAAgAAAP7//P/7//v/+//7//v/+//7//v/+//9/wAAAgAHAA0AEwAXABsAHgAhACcALgA0ADcAOgA8ADsAOQA3ADUANwA5ADYAMAAqACMAHgAbABcAEwAPAAsACQAIAAgACgANABAAFQAbAB8AIQAlACwAMwA6AEQATgBXAGAAZwBoAGYAaABqAG0AbgBwAHMAcQBqAGMAWgBMAEUASgBVAFwAYQBoAHAAdgB8AHwAegB3AHYAeAB6AHsAfAB+AIAAgwCHAIwAigCDAHgAZwBWAEoAQQA5ADcAOQA6ADkANwA0ADIANgA9AEEAPwA9ADwAOwA5ADoAPQA6ADIAJwAcABIACwALAAkABwAFAAUABAAEAAUABgAGAAUAAgD9//v/+//8//7/AAAEAA8AGAAfACMAIgAdABoAHQAjACsANgBBAE0AXABoAHAAeACBAIgAjQCOAIsAhwB/AHcAcABpAF0ATgBEAD4AOQAzACwAJgAfABoAFwAWABYAFwAXABUAFAAUABIADwAMAAkACQAIAAgACAAIAAYAAwAAAP///f/7//v//P/9//z//v8GAA4AGAAhACkALwA3AD8ARgBLAFAAWQBlAHMAgACIAJEAmwCkAKkApwCkAKQApACfAJcAkwCUAJgAnACeAJkAkACHAHwAcABnAGMAYgBjAGcALAApACQAHgAZABMACwABAP7///8BAAIABAAFAAUABAAEAAMAAQD///7/+//7//v/+//7//v//P/8//v//f8AAAMABQALABEAFQAYABoAHAAfACUAKwAvADIANQA1ADMAMAAtAC0ALQAqACYAIgAfAB0AHAAaABgAFQASABEAEAAOAA4ADwARABYAHAAfACAAJQArADIAOgBEAFAAWABeAGIAYgBgAGEAYgBjAGQAZgBpAGgAYwBdAFYASwBCAEQASwBSAFcAXABgAGUAawBtAG0AbgBwAHYAewB/AIMAhgCGAIQAhQCFAIEAewBxAGEAUQBHAEAANwAzADQANwA2ADMAMAAwADYAPQBAAEAAQQBBAD8APQA/AEQAQgA7ADEAJQAaAA4ACwAJAAgABwAGAAQAAgACAAMAAwACAP//+//7//v/+//9////CQAVACAAJgAqACoAJgAkACUAKQAxAD0ASQBVAGQAcQB7AIQAiwCQAJQAlQCRAIwAhQB9AHMAZwBZAEoAQAA5ADQALwApACIAGwAXABUAFAAUABUAFgAVABQAEwARAA0ACgAIAAkACQAJAAgACAAFAAIAAAD+//z/+//7//v/+//7//z/AQAJABIAGgAgACUAKgAyADoAQQBIAE8AWQBmAHMAewCDAI4AmACcAJoAmACWAJUAlQCSAJEAkwCWAJgAmQCVAI0AhAB6AG0AZQBhAF8AXgBiAC0AKwAmACEAGwAVAAwAAwD+/wAAAQADAAUABgAFAAQAAwACAAEAAAD///z/+//7//v/+//7//v/+//7//3/AQAEAAYACQANABAAEgAUABYAGAAcACIAJgApACwALAArACkAJQAhACAAIAAeABwAHAAcABwAHAAbABoAGQAYABYAEwARABEAFAAZAB0AHgAeACIAKAAxADsARwBRAFYAWABZAFcAVgBWAFcAWABZAFwAXwBfAFsAVwBRAEcAPgA8AD8ARABLAFEAVQBaAGAAYgBkAGkAcAB4AH8AhgCLAI4AigCDAH8AfQB4AHMAbABfAFEASABBADkAMgAwADEAMQAuACwALgAzADgAPABBAEcARgBAAD0ARABKAEkAQAA2ACwAIQAUAAoACAAGAAYABgAEAAIAAAAAAAAA///9//v/+//7//v/+/8BAA4AGgAlAC0AMQA0ADMAMQAyADYAPwBLAFcAYgBuAHwAigCVAJkAmwCeAJ8AmgCRAIcAfgByAGUAVQBGADsAMwAvACsAJQAeABkAFQATABEAEQAUABYAFQAUABIADwALAAgACAAIAAkACgAJAAcABAABAP///f/7//v/+//7//v/+//8//7/BAALABEAFgAZAB0AJAAtADYAPwBHAE8AWwBoAHEAeACDAI8AkwCQAI0AiwCKAIsAjQCOAI8AkACRAJIAjwCHAH0AcQBkAF4AWwBZAFgAWwA=";
// kanta/mut6q-havop2/geles/1asa.ts
const SKULPTAAKVANIVELO = -288;
const SKULPTAAKVAMASKO = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP9/AAAAAAAAAAAAAAAAAPh/AAAAAAAAAAAAAAAAAAAAAID//wEAAAAAAAAAAAAAAID//wcAAAAAAAAAAAAAAAAAAACA//8HAAAAAAAAAAAAAADg//8PAAAAAAAAAAAAAAAAAAAAwP//DwAAAAAAAAAAAAAA8P//fwAAAAAAAAAAAAAAAAAAAMD//38AAAAAAAAAAAAAAP7///8BAAAAAAAAAAAAAAAAAADA////A/wfAAAAAAAAAID/////AQAAAAAAAAAAAAAAAAAAwP///////x8AAAAAAACA/////wMAAAAAAAAAAAAAAAAAAMD/////////AQAAAAAA+P//////AwAAAAAAAAAAAAAAAADA/////////38AAAAAAPz//////wcAAAAAAAAAAAAAAAAAwP///////////wAAAAD///////8fAAAAAAAAAAAAAAAAAMD/////////////////////////PwAAAAAAAAAAAAAAAADg/////////////////////////38AAAAAAAAAAAAAAAAA4P//////////////////////////AAAAAAAAAAAAAAAAAOD//////////////////////////wEAAAAAAAAAAAAAAADg//////////////////////////8DAAAAAAAAAAAAAAAA4P////8AwP///////////////z/+AwAAAAAAAAAAAAAAAMD///8DAAD4//////////8//P8/+AcAAAAAAAAAAAAAAADA////AQAAAP//////////AwD/P/gHAAAAAAAAAAAAAAAA4P///wEAAADA/////////wAA/B/wDwAAAAAAAAAAAAAAAOD///8BAAAAAMD//////wcAAAAA4A8AAAAAAAAAAAAAAADg////AQAAAAAAAAD///8DAAAAAOAPAAAAAAAAAAAAAAAA4P///wEAAAAAAAAAwP8fAAAAAADAHwAAAAAAAAAAAAAAAOD///8BAAAAAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAAAADg////AQAAAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAA4P///wEAAAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAOD///8DAAAAAAAAAAAAAAAAAAAAgP8HAAAAAAAAAAAAAADg////AwAAAAAAAAAAAAAAAAAAAID/DwAAAAAAAAAAAAAA4P///wMAAAAAAAAAAAAAAAAAAAAA/x8AAAAAAAAAAAAAAOD///8DAAAAAAAAAAAAAAAAAAAAAP8fAAAAAAAAAAAAAADg////AwAAAAAAAAAAAAAAAAAAAAD/HwAAAAAAAAAAAAAA4P///wMAAAAAAAAAAAAAAAAAAAAA/x8AAAAAAAAAAAAAAOD///8DAAAAAAAAAAAAAAAAAAAAgP8fAAAAAAAAAAAAAADg////AwAAAAAAAAAAAAAAAAAAAID/HwAAAAAAAAAAAAAA4P///wMAAAAAAAAAAAAAAAAAAACA/x8AAAAAAAAAAAAAAOD///8BAAAAAAAAAAAAAAAAAAAAwP8fAAAAAAAAAAAAAADg////AQAAAAAAAAAAAAAAAAAAAMD/DwAAAAAAAAAAAAAA4P///wEAAAAAAAAAAAAAAAAAAADA/w8AAAAAAAAAAAAAAOD///8AAAAAAAAAAAAAAAAAAAAAwP8PAAAAAAAAAAAAAADg////AAAAAAAAAAAAAAAAAAAAAMD/DwAAAAAAAAAAAAAA4P//fwAAAAAAAAAAAAAAAAAAAACA/w8AAAAAAAAAAAAAAOD//38AAAAAAAAAAAAAAAAAAAAAgP8PAAAAAAAAAAAAAADg//9/AAAAAAAAAAAAAAAAAAAAAAD/BwAAAAAAAAAAAAAA4P//fwAAAAAAAAAAAAAAAAAAAAAA/AMAAAAAAAAAAAAAAMD//z8AAAAAAAAAAAAAAAAAAAAAAMABAAAAAAAAAAAAAADA//8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";
// kanta/mut6q-havop2/geles/1asaha1iq.ts
const SKULPTAHAXAIQ = [
	{
		"x": -14592,
		"z": 4096,
		"las": 20
	},
	{
		"x": -14080,
		"z": 1536,
		"las": 16
	},
	{
		"x": -12288,
		"z": -11008,
		"las": 16
	},
	{
		"x": -16768,
		"z": 12544,
		"las": 20
	},
	{
		"x": -6912,
		"z": 9728,
		"las": 20
	},
	{
		"x": 9728,
		"z": 11648,
		"las": 20
	},
	{
		"x": 3840,
		"z": 11008,
		"las": 18
	}
];
// kanta/mut6q-havop2/geles/habs2.ts
const SKULPTABIOMOJ = "kiRJkiRt27Ztk7Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrRtmyRJkiRp27ZNkiRJkiRJ2rZt27ZNkiRJkiRJkiRJkiRJ0rZt27ZNkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRtkiRJkiRp27ZJkiRJkiRJkrZt27ZJkiRJkiRJkiRJkiRJkrZt27ZJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkrZtkiRJkiRJ27ZJkiRJkiRJkrRt27ZNkiRJkiRJkiRJkiRJkrRt2zZJkiRJkiRJ2yRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27ZJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJ27ZtkiRJkiRJ2jZJkiRJkiRJkrZNkrZNkiRJkiRJkiRJkiRJkiRtkyRJkiRJkiRJ27ZNkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27ZJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZtmyRJ2rZNkiRJkiRJ2jZJkiRJkiRJ0iZJkqRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27ZtkiRJ27Zt27Zt27Zt27Zt27Zt27Zt2zZJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJ0jZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27ZtkyRJ27Zt27Zt27Zt27Zt27Zt27Zt2zZJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJ0rZNkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27ZtmyRp27Zt27Zt27Zt27Zt27ZtmyRt2yZJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJkrZtkyRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt2yRp27Zt27Zt27Zt27Zt27ZtmyRt2yZJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJkrZt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRt2yZJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJkrZt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt2yZJ27Zt27Zt27Zt27Zt27Zt27Zt27Ztk6Rt2zZJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27ZtmyRJkiRJkiRJkiRJkrZt2zZNkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Ztm7Rt2zZJkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkrRt27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkrRt27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkiRJkiRJkrRt27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJ27Zt27Zt27ZtkrZt27Zt27Zt27ZJkiRJkiRJkiRJkrRt27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJ27Zt27Zt27ZNkrRt27Zt27Zt27ZJkiRJkiRJkiRJkrRt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJ27Zt27Zt27ZNkqRt27Zt27Zt27ZJkiRJkiRJkiRJkrRt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJ27Zt27Zt27ZNkqRt27Zt27Zt2zZJkiRJkiRJkiRJkqRt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJ2rZt27Zt27ZNkrRt27Zt27Zt2yRJkiRJkiRJkiRJkqRt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJ0rZt27Zt27ZNkrRt27Zt27ZtmyRJkiRJkiRJkiRJkiRt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt2yZJ0rZt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkrZt27Zt27ZNkrZt27Zt27ZtkyRJkiRJkiRJkiRJkiRt27ZNkiRJkiRJkiRJkiRJkrRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt2yRJkrRt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkrZt27Zt27ZJkrZt27Ztk7ZtkiRJkiRJkiRJkiRJkiRt27ZNkiRJkiRJkiRJkiRJkrRtkiRJkiRJkiRp27Zt27Zt27Zt27Zt27ZtmyRJkqRt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkrRt27Zt27ZJ0rZt27Ztk6RtkiRJkiRJkiRJkiRJkiRp27ZtkiRJkiRJkiRJkiRJkrRtkyRJkiRJkiRp27Zt27Zt27Zt27Zt27ZtmyRJkqRt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkqRt27Zt2zZJ0rZt27Ztk6RtkiRJkiRJkiRJkiRJkiRJ27ZtkiRJkiRJkiRJkiRJkrRtmyRJkiRJkiRp27Zt27Zt27Zt27Zt27ZtmyRJkiRt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkqRt27Zt2yZJ2rZt27Ztk6Rt2zZJkiRJkiRJkiRJkiRJ0jZJkiRJkiRJkiRJkiRJkrZt2yRJkiRJkiRp27Zt27Zt27Zt2rZt27ZtmyRJkiRt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRt27Zt2zZJ27Zt27Ztk6Rt2zZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt2yRJkiRJkiRp27Zt27Zt27Zt0rZt27ZtkyRJkiRt27Zt27Zt27Zt27Zt27Zt27ZtmyRJkiRt27Zt27Zt27Zt27Ztk6Rt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt2yZJkiRJkiRp27Zt27Zt27ZtkrZt27ZtkyRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRt27Zt27Zt27Zt27Ztk7Rt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt2zZJkiRJkqRt27Zt27Zt27ZtkrZt27ZtmyRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt2zZJkiRJkrZt27Zt27Zt27ZtkrZt27ZtmyRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt27ZJkiRJ0rZt27Zt27Zt27ZtkrRt27ZtmyRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27ZJkiRt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27ZNkiRJ0rZt27Zt27Zt27ZtkrRt27ZtmyRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27ZJkiRt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27ZtkyRJ2rZt27Zt27Zt27ZtkqRt27ZtmyRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27ZJkqRt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkqRNkrZtkyRtmyRJkrRt27Zt2yRJ2rZt27Zt27Zt27ZtkqRt27ZtmyRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27ZJkqRt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt2zZJ27Zt27Zt27Zt27ZtkqRt27ZtmyRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27Zt27Ztk7Zt2yZJkiRJkiRJ2jZJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkqRt27ZtmyRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27Zt27ZtkyRJ0iZJkiRJkiRJ27ZJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkqRt27Zt2yRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27Zt27ZtkyRJ0rZJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkqRt27Zt2zZJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkrZt27Zt27Zt27Zt27Zt2yZJ07Zt2yZJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkrRt27Zt27ZNkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZtkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Ztk7Rt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Ztm7Rt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZtkyRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtmyRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtmyRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtG8lt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtG0lu27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtG0lu27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZN2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtG0ly27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Ztk6Rt27Zt27Zt0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtG0mS27Zt27Ztk7Zt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJ0rZt27Zt07Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt20iS27Zt27Ztk7Rt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt20iS3LZt27Ztm7Zt2zZJkiRJkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt20iS3LZt27Zt27Zt2zZJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt20iS3LZt27Zt27Zt2zZJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt20aS5LZt27Zt27Zt2zZJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtmyRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt20aS5LZt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtmyRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt20aSJLdt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRp27Zt27Ztm7Rt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zaSJLdt27Zt27Zt2yRJkiRJkiRJkiRJkqRt2zZJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRp27Zt27ZtkyRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zaSJLdt27Zt27Zt2yZJkiRJkiRJkiRJ0rZt27ZJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRp27Zt27ZtkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zaSJLdt27Zt27Zt2zZJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtmyRp27Zt27ZtkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Ztk6Rt20aSJLdt27Zt27Zt27ZtkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2rZtmyRt27Zt27ZtkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRt20aSJLdt27Zt27Zt27Zt2zZJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZN0rZt26Rt27Zt27ZtkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRt20iS5LZt27Zt27Zt27Zt27ZJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrZt27Zt27Zt27ZtkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRp20iS5LZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27ZtkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJ20iS5LZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkrRt27Zt27Zt27ZtkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJEkmS3LZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkrRt27Zt27Zt27ZtkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJIkmS3LZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkqRt27Zt27Zt27ZtkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJIkmS27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkqRt27Zt27Zt27ZtkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJIkmS27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRt27Zt27Zt27ZtkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJIkmS27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRp27Zt27Zt27ZtkiRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJJEmS2rZtmyRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrZt27Zt27Zt27ZtkiRJkrRNkrZNkrRt27Zt27Zt27Zt27Zt27ZJkiRJJElS0rZtkiRJkqRt27Zt27Zt27Zt27Zt27Ztm7Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJ0rZt27Zt27Zt27ZtkiRJkrRJkiRJkqRt27Zt27Zt27Zt27Zt27ZNkiRJJElSkrZJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJ0rZt27Zt27Zt27Zt0rZt27ZJkiRJkqRt27Zt27Zt27Zt27Zt27ZNkiRJJElKkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJ0rZt27Zt27Zt27Zt2rZt27ZJkiRJkqRt27Zt27Zt27Zt27Zt27ZNkiSJJElKkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJ0rZt27Zt27Zt27Zt2rZt27ZJkiRJkqRt27Zt27Zt27Zt27Zt27ZNkiSJJElKkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrZt27Zt27Zt27Zt2rZt27ZJkiRJkqRt27Zt27Zt27Zt27Zt27ZJkiSJJElKkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrZt27Zt27Zt27Zt27Zt2zZJkiRJkqRt27Zt27Zt27Zt27Zt27ZJkiSJJElKkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrZt27Zt27Zt27Zt27Zt2zZJkiRJkqRt27Zt27Zt27Zt27Zt27ZNkiSJJElKkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrZt27Zt27Zt27Zt2rZt2zZJkiRJkqRt27Zt27Zt27Zt27Zt27ZNkiSJJElKkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27ZtkiRp2yZJkiRJkqRt27Zt27Zt27Zt27Zt27ZNkiSJJElSkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27ZtkiRJ2yZJkiRJkiRt27Zt27Zt27Zt27Zt27ZNkiSJJElSkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkqRNkiZJ2rZt27ZtkiRJ2iRJkiRJkiRt27Zt27Zt27Zt27Zt27ZJkiSJJEmSkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJ2rZt27ZtkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27ZJkiSJJEmSlCRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJ2rZt27ZtkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt2zZJkiSJJEmSpCRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJ27Zt27ZtkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt2yZJkiSJJEmSJCRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkrRJ0rZt27Zt27ZtkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt2yZJkiSJJEmSJAFJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt2yRJkiSJJEmSJAFIkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt2yRJkiSJJEmSJAlAkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt2yRJkiSJJEmSJEkCmyRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27ZtmyRJkiSJJEmSJEkS2yRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27ZJ2iZJkiRJkiRJ27Zt20iSJElyAwAA27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27ZtmyRJkiSJJEmSJEmS3CZJkiRp27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRJ2raNJEmSJEmSJAEA27Zt27Zt27Zt2yZtk7Rp27ZtkiRJkiRJkiRJkiRp27Zt27Zt27Zt27ZtkyRJkiSJJEmSJEmSJLdJkiRt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkiRJkiRJkiRJ0jaSJEmSJEmSJAkA2LZt27ZNkrZt2yRJkiRJ27ZtkiRJkiRJkiRJkiRp27Zt27Zt27Zt27ZtkyRJkiSRJEmSJEmSJLltm6Rt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJ0kaSJEmSJEmSJEkS2LZt27ZJkqRtmyRJkiRt27ZtkiRJkiRJkiRJkiRp27Zt27Zt27Zt27ZtkiRJkiSRJEmSJEmSJEly2wQAwLZt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJIkmSJEmSJEmSJEmS3DYAkqRJkiRpkiRJkiRt27ZtkiRJkiRJkiRJkiRp27Zt27Zt27Zt27ZNkiRJkiSRJEmSJEmSJEmSJAAAAEmSJMlp27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiSJJEmSJEmSJEmSJEmSxAAAkiRJkiRJkiRJkiRt27ZtkiRJkiRJkiRJkiRp27Zt27Zt27Zt27ZJkiRJkiSRJEmSJEmSJEmSJEmSJEmSJEmSJMlt27Zt27Zt2yZJkiRJkiRJkiRJkiSJJEmSJEmSJEmSJEmSJAAAkiRJkiRJkiRJ27Zp27ZtkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27ZJkiRJkiSRJEmSJEmSJEmSJEmSJEmSJEmSJEmS3LZt27Zt2zZJkiRJkiRJkiRJkkiSJEmSJEmSJEmSJEmSJEmSpCRJkiRJkiRt27ZN2rZtkiRJkiRJkiRJkiRJ27Zt27Zt27Zt2zZJkiRJkiSRJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEly27Zt27ZJkiRJkiRJkiRJAkmSJEmSJEmSJEmSJEmSJEmSJCVJkiRJkqRt27ZtkiRtkiRJkiRJkiRJkiRJ2rZt27Zt27Zt2yZJkiRJkiSRJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmS27ZNkiRJkiRJkiRJJEmSJEmSJEmSJEmSJEmSJEmSJElJkiRJkrRtk7ZtkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt2yZJkiRJkiSRJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJElukyRJkrZtkiRpkiRJ2zZJ0iRJkiRJkiRJ2rZt27Zt27Zt2yZJkiRJkiSSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJElymyRJkiRJkiRJkiRJ27ZJ2jZJkiRJkiRJ2rZt27Zt27Zt2yZJkiRJkiSSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmS2yRJkiRJkiRJkiRJ27Zt27ZJkiRJkiRJ2rZt27Zt27Zt2yRJkiRJkiSSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmS3CZJkiRJkiRJkiRJ27Zt27ZNkiRJkiRJ2rZt27Zt27Zt2yRJkiRJkiSSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmS5CZtkiRJkiRJkiRJ27Zt27ZtkiRJkiRJ0rZt27Zt27ZtmyRJkiRJkiSSJEmSJEmSJEmSJEmSkrRtkiSRJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEluI0mS5LZtmyRJkiRJkiRJ27Zt27ZtkiRJkiRJ0rZt27Zt27ZtkyRJkiRJkqSRJEmSJEmSJEmSpCRJkqRNkiRJkkiSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEkCAEmSJEmSJElu20iSJLdtmyRJkiRJkiRJ27Zt27ZNkiRJkiRJ0rZt27Zt27ZtkiRJkiRJkqSRJEmSJEmSJEmSnCRJkiRJkiRJkiRJJEmSJEmSJEmSJEmSJEmSJEmSJEmSJEmSJAAAGwAAJEmSJElu20iSJLdt2yRJkiRJkiRJ27Zt27ZJkiRJkiRJ0rZt27Zt27ZNkiRJkiRJkiSSJEmSJEmSJEmSnCRJkiRJkiRJkiRJkiSRJEmSJEmSJEmSJEmSJEmSJEmSJEmS27Zt27ZtG0mSJEls20aSJLlp2yZJkiRJkiRt27Zt27ZJkiRJkiRJ2rZt27Zt27ZNkiRJkiRJkiSSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJ2ySRJEmSJEmSJEmSJEmSJEmSJCVp27Zt27Zt27Zt27Zt2zaSJLlt2zZJkiRJkiRp26Zt2zZJkiRJkiRJ2rZt27Zt27ZJkiRJkiRJkiSSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJJEmSJEmSJEmSpCRp27Zt27Zt27Zt27Zt2zaSJLlt27ZJkiRJkiRJkiRt2yZJkiRJkiRJ2rZt27Zt27ZJkiRJkiRJkiSSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiSRJEmSJElJkiRt27Zt27Zt27Zt27Zt27aRJMlt27ZNkiRJkiRJkiRp2yRJkiRJkiRJ2rZt27Zt27ZJkiRJkiRJkiSSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27aRJMlt27ZNkiRJkiRJkiRJmyRJkiRJkiRJ2rZt27Zt27ZJkiRJkiRJkiSSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt27SNJElu27ZtkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27ZJkiRJkiRJkiSSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt26SNJElu27ZtkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt2zZJkiRJkiRJkiSSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt26SNJEmSJLdtkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt2iZJkiRJkiRJkiSSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Ztk7Zt26aNJEmSJLltkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27ZtkiRJkiRJkiRJkiSSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27ZtkiRJkqZtJEmSJMltkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27ZtkyRJkiRJkiRJkiSSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt2zZJkiRJkqZtJEmSJMltkyRJkiRJkiRpkiRJkiRJkiRJ0rZt27ZtmyRJkiRJkiRJkiSSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt26Rt27Zt2yZJkiRJkiRtJEmSJMltmyRJkiRJkqRtmyRJkiRJkiRJkrZt27ZtmyRJkiRJkiRJkjSSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt2yRJkiRJkiRtJEmSJMltmyRJkiRJkrRt2yZJkiRJ2jZJkrRt27ZtmyRJkiRJkiRJkjaSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27ZtkyRJkiRJkiSNJEmSJMltmyRJkiRJkrRt2zZJkiRJ2zZJkrRt27ZtmyRJkiRJkiRJkgaSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27ZtkiRJkiRJkiSNJEmSJMltmyRJkiRJkrZt2zZJkiRp27ZJkqRt27ZtmyRJkiRJkiRJkgaSJEmSJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt2yZJkiRJkiRJkqSNJEmSJMltmyRJkiRJkrZt27ZJkiRt27ZJkqRt27ZtmyRJkiRJkiRJkgaSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt2yRJkiRJkiRJkqSRJEmSJMltkiRJkiRJkrZt27ZNkqRt27ZJkrRt27ZtmyRJkiRJkiRJkgaSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27ZtmyRJkiRJkiRJkqSRJEmSJLltkiRJkiRJkrZt27ZtkrRt27ZNkrRt27ZtmyRJkiRJkiRJkjaSJEmSJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27ZtkyRJkiRJkiRJkqSRJEmSJLltkyRJkiRJ0rZt27Ztk7Zt27ZNkrRt27ZtmyRJkiRJkiRJkjaSJEmSJEmSJEmSkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27ZtkiRJkiRJkiRJkqSRJEmSJLltkyRJkiRJ2rZt27Ztk7Zt27ZNkrZt27ZtmyRJkiRJkiRJkjaSJEmSJEmSJEmSkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27ZNkiRJkiRJkiRJkqSRJEmSJLlt27ZNkiRJ27Zt27ZtkrZt27ZNkrZt27Zt2yRJkiRJkiRJkjaSJEmSJEmSJElSkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt2zZJkiRJkiRJkiRJkqSNJEmSJLlt27ZtmyRJ27Zt27ZNkrRt27ZNkrZt27Zt2yRJkiRJkiRJkjaSJEmSJEmSJElSkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt2yZJkiRJkiRJkiRJkiSNJEmSJLlt27ZtmyRJ27Zt27ZNkrRt27ZNkrZt27Zt2yRJkiRJkiRJkjaSJEmSJEmSJElSkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt2yRJkiRJkiRJkiRJkiRtJEmSJLdt27Zt2yRJ27Zt27ZNkqRt27ZNkrZt27Zt2yZJkiRJkiRJkgSSJEmSJEmSJElSkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt27Zt27Zt2yRJkiRJkiRJkiRJkiRtG0mS5LZt27Zt2yRJ27Zt27ZNkqRt27ZN0rZt27Zt2zZJkiRJkiRJkgSQJEmSJEmSJElKkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt2yRJkiRJkiRJkiRJkiRp27aR3LZt27Zt2yZJ27Zt27ZtkiRt27ZN2rZt27Zt2zZJkiRJkiRJkgSQJEmSJEmSJElKkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27ZtmyRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt2yZJ27Zt27ZtkyRJkiRp27Zt27Zt27ZJkiRJkiRJkgSQJEmSJEmSJElJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27ZtmyRJkiRJkiRJkiRJkiRJkrZt27Zt27Zt2zZJ27Zt27Zt2yRJkiRp27Zt27Zt2zZJkiRJkiRJkgSQJEmSJEmSJClJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27ZtkyRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27ZJ27Zt27Zt27ZNkiRp27Zt27Zt2yZJkiRJkiRJkjSAJEmSJEmSJCVJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27ZtkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27ZN27Zt27Zt27ZtkiRt27Zt27ZtmyRJkiRJkiRJkgaAJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27ZNkiRJkiRJkiRJkiRJkrRJkiRt26Zt27Zt27ZJ27Zt27Zt27Ztk6Rt27Zt27ZtkiRJkiRJkiRJkgSAJEmSJEmSpCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27ZNkiRJkiRJkiRJkiRJkjZJkiRpk7Zt27ZtkiRJ27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkgCAJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27ZtkiRJkiRJkiRJkiRJkjZJkqRt27Zt27ZtmyRJ27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkgCAJEmSJEmSlCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27ZtkiRJkiRJkqRt27ZJ0jZJ0rZt27Zt27ZtmyRJ27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkgSAJEmSJEmSkiRJkiRp2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27ZNkiRJkiRJkrRt27Zt2zZJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkqQkSQSAJEmSJElKkiRJkiRt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27ZNkiRJkiRp27Zt27Zt2zZJkrZt27Zt27Zt27Zt27Zt2zZtkqRt2rZJ27ZtkyRJkiRJkiRJkpQkSQCAJEmSJElJkiRJkiRt2zZJkiRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27ZNkiRJkiRp27Zt27Zt2zZJkrRt27Zt27Zt27Zt27Zt2yRJkiRJkiRJ27ZtkyRJkiRJkiRJkpIkSQCAJEmSJElJkiRJkiRp27ZJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27ZJkiRJkiRp27Zt27Zt27ZJkrRt27Zt27Zt27ZtmyRJkiRJkiRJkiRp2yZNkiRJkiRJkiRJUpIkSQCAJEmSJClJkiRJkiRp27ZtkiRJkiRJkiRJkiRJkiRJkiRJkrZt27Zt27ZtmyRJkiRJkiRJ27Zt27Zt27ZNkrRt27Zt27Zt27ZtkiRJkiRJkiRJkiRp2yZJkiRJkiRJkiRJSpIkSQKMJEmSJCVJkiRJkiRp27Zt2yRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27ZtkyRJkiRJkiRJ2rZt27Zt27ZtkqRt27Zt27Zt27ZtkiRJkiRJkrZNkiRt2yZJkiRJkiRJkiRJSZIkSZKMJEmSJCVJkiRJkiRp27Zt2yZJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27ZtkiRJkiRJkiRJ2rZt27Zt27Ztk6Rt27Zt27Zt27ZtkiRJkiRJkrZtkqRt2yZJkiRJkiRJkiQpSZIkSZKEJEmSpCRJkiRJkiRp27Zt2zZJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27ZNkiRJkiRJkiRJ0rZt27Zt27ZtkyRt27Zt27Zt27ZtkiRJkiRJkrRtk7Rt2yZJkiRJkiRJkiQpSZIkSZKEJEmSpCRJkiRJkiRp27Zt27ZtkiRJkiRJkiRJkiRJkiRJkrZt27Zt27ZNkiRJkiRJkiRJ0rZt27Zt27Ztk6Rt27Zt27Zt27ZtkiRJkiRJkrRtkrRt2yZpkyRJkiRJkiQpSZIkSZKQJEmSlCRJkiRJkiRp27Zt27Zt2yZJkiRJkiRJkiRJkiRJkrZt27Zt27ZNkiRJkiRJkiRJ0rZt27Zt27Ztk7Rt27Zt27Zt27ZtkiRJkiRJkrRtk7Zt27ZtmyRJkiRJkiQlSZIkSZKQJEmSlCRJkiRJkiRp27Zt27Zt2zZJkiRJkiRJkiRJkiRJkrZt27Zt27ZJkiRJkiRJkiRJ0rZt27Zt27Zt0rZt27Zt27Zt27ZtkiRJkiRJkrZt0rZt27Zt2yRJkiQpkaQkSZIkSZKQJEmSjCRJkiRJkiRp27Zt27Zt27ZJkiRJkiRJkiRJkiRJkrZt27Zt2zZJkiRJkiRJkiRJ0rZt27Zt27ZN2rZt27Zt27Zt27ZtkiRJkiRJkrZt0rZt27Zt2yZJkiQlSZIkSZIkSZKQJEmSTCJJkiRJkiRp27Zt27Zt27ZJkiRJkiRJkiRJkiRJkrRt27Zt2yZJkiRJkiRJkiRJ0rZt27Zt27ZJ0rZt27ZNkrZt27ZtkiRJkiRJ0rZt2rZt27Zt2yZJkqQkSZIkSZIkSZKQJEmSTJJEkiRJkiRt27Zt27Zt27ZJkiRJkiRJkiRJkiRJkqRt27ZtmyRJkiRJkiRJkiRJ0rZt27Zt2zZJ0rZt27ZNkrRt27ZtkiRJkiRt27Zt27Zt27Zt2zZJkpQkSZIkSZIkSZKQJEmSTJIkSRJJkiRt27Zt27Zt2zZJkiRJkiRJkiRJkiRJkiRp27ZNkiRJkiRJkiRJkiRJ0rZt27Zt2zZJ0rZt27ZtkrRt27ZtkiRJkqRt27Zt27Zt27Zt27ZJkpQkSZIkSZIkSZKQJEmSTJIkSZIkkSRJ2rZt27Zt2yRJkiRJkiRJkiRJkiRJkiRJ27ZJkiRJkiRJkiRJkiRJ2rZt27Zt2zZJ0rZt27Ztm7Zt27ZtkiRJkrRt27Zt27Zt27Zt27ZNkpQkSZIkSZIkSZKQJEmSTJIkSZIkkSRJ0rZt27ZtmyRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt2zZJ0rZt27Zt27Zt27ZtkiRJkrRt27Zt27Zt27Zt27ZNkpQkSZIkSZIkSZKEJEmSSZIkSZIkkRJJkrZt27ZtkyRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQpSbZt27Zt27ZJ2rZt27Zt27Zt27ZtkiRJkrRt27Zt27Zt27Zt27ZtkpQkSZIkSZIkSZIkJEmSSZIkSZIkUhJJUpJs27ZtkyRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQlSbJt27Zt27ZN27Zt27Zt27Zt27ZtkiRJkrRt27Zt27Zt27Zt27Ztk5QkSZIkSZIkSZIkIUkySZIkSZIkSiJJSZJk27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkqQkSbJt27Zt27Zt27Zt27Zt27ZJkrZtkiRJkrRt27Zt27Zt27Zt27Ztm5QkSZIkSZIkSZIkCUkmSZIkSZIkSSQpSZIk2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkpQkSbJt27Zt27Zt27Zt27Zt2zZJkrRtkiRJkqRt27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkCUkmSZIkSZIkiSQlSZIk2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkpQkSbJt27Zt27Zt27Zt27Zt2zZJkrRtkiRJkqRt27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkkaQkSZIk2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkpIkSbJt27Zt27Zt27Zt27Zt2yZJkqRtkiRJkiRt27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkkpQkSZIk2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZtW5IkSbZt27Zt27Zt27Zt27Zt2yZJkqRtkiRJkiRp27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZJEkpIkSZIk2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZtS5IkSbZt27Zt27Zt27Zt27Zt2yRJkqRtkiRJkiRJ27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZJIUpIkSZIk2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZtS5IkybZt27Zt27Zt27Zt27ZtmyRJkqRtkiRJkiRJ27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZJISpIkSZIk2SZJkiRJkiRJkiRJkiRJkiRJ2yZJkiRJkiRJkiRJ2rZtSZIkybZt27Zt27Zt27Zt27ZtmyRJkiRtkiRJkiRJ27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSSJJkiRJkiRJkiRJkiRJkiRJ2zZJkiRJkiRJkiRJ2rYtSZIk2bZt27Zt27Zt27Zt27ZtkyRJkiRtkiRJkiRJ27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSRJJUiJJkiRJkiRJkiRJkiRJ2jZJkpQkSSJJkiRJ27YtSZIk2bZt27Zt27Zt27Zt27ZtkyRJkiRpkiRJkiRJ27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSRJJkiRJkiRJkiRJkiRJ0rZJSZIkSZIkSSRJ27YlSZIk27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZJEkiRJkiRJkiRJkiRJUpIkSZIkSZIkSZIk2bYkSZJk27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkkiRJkiRJkiRJkiRJSZIkSZIkSZIkSZIkyZYkSZJs27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZJEkiRJkiRJkiQpSZIkSZIkSZIkSZIkSZIkSZJt27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkkiRJSSJJkqQkSZIkSZIkSZIkSZIkSZIkybZt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkkiQpSSJJUpIkSZIkSZIkSZIkSZIkSZIk27Zt27Zt27ZtmyRJ27Zt27ZtkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkkZIkSSJJSZIkSZIkSZIkSZIkSZIkSZJk27Zt27Zt27ZtmyRJkiRp27ZNkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSSQpSZIkSZIkSZIkSZIkSZIkSZJk27Zt27Zt27ZtmyRJkiRJ2rZJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkkSQlSZIkSZIkSZIkSZIkSZIkSZJk27Zt27Zt27ZtmyRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkkpQkSZIkSZIkSZIkSZIkSZIkSZJs27Zt07Zt27ZtmyRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkkpIkSZIkSZIkSZIkSZIkSZIkSZJt27Zt07Zt27ZtmyRJkiRJkiRJkiRJkiRJkjZJkiRt27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSbJt27Zt27Zt27ZtmyRJkiRJkiRJkiRJkiRJ0jZJkiRt27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSbZt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJ2yZJkiRt27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSbZt27Zt27Zt27Zt2yRJkiRJkiRJ0iZJkiRJ2yZJkiRp27Zt27Zt27Zt27Zt25YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSbZt27Zt27Zt27Zt2yZJkiRJkiRJ2zZJkiRJ2yZJkiRJ27Zt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkybZt27Zt27Zt27Zt2yZJkiRJkiRp27ZJkiRJ2yZJkiRJ2rZt27Zt27Zt27Zt27YkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkybZt27Zt27Zt27Zt2zZJkiRJkiRt27ZJkiRJ2yZJkiRJ2rZt27Zt27Zt27Zt27YlSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIk2bZt27Zt27Zt27Zt27ZJkiRJkiRt27ZJkiRJ2yZJkiRJ0rZt27Zt27Zt27Zt27YlSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZJISpIkSZIkSZIkSZIkSZIkSZIk2bZt27Zt27Zt27Zt27ZNkiRJkqRt27ZNkiRJ2yZJkiRJ2rZt27Zt27Zt27Zt27YlSbIlSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSRJJUpIkSZIkSZIkSZIkSZIkSZIk2rZt27Zt27Zt27Zt27ZtkiRt26Rt27ZNkiRJ2yZJkiRJ2rZt27Zt27Zt27Zt27Zt27YlSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSTJJkpIkSZIkSZIkSZIkSZIkSZIk2rZt27Zt27Zt27Zt27Ztm7Rt27Zt27ZtkiRJ2yZJkiRJ27Zt27Zt27Zt27Zt27Zt27YtSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSTZJkpIkSZIkSZIkSZIkSZIkSZIk0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRt27Zt27Zt27Zt27Zt27Zt27ZtSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkiSRJ0rYkSZIkSZIkSZIkSZIkSZJE0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJ2rZt27Zt27Zt27Zt27Zt27Zt27ZtS5IkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkkiRJ2rZtSZIkSZIkSZIkSZIkSZJI0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtW5IkSZIkSZIkSZIkSZIkkpIkSZIkSZIkSZIkSZJIkiRJ0rZtS5IkSZIkSZIkSZIkSRJJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt25QkSZIkSZIkSZIkSZJk27YtSZIkSZIkSZIkkSRJkiRJkrRtW5IkSZIkSZIkSZIkSSJJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt26YkSZIkSZIkSZIkSaRt27ZtW5IkSZIkSZJIkiRJkiRJkqRtkyQlSZIkSZIkSZIkSSRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zYpSZIkSZIkSSJJ0rZt27Zt27ZtSZIkSSRJkiRJkiRJkiRNkrZtS5IkSZIkiSRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJSZJESpIkiSRJ0rZt27Zt27ZtkyRJkiRJkiRJkiRJkiRJ0rZt25JsmyRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJ0rZt27Zt27ZtkyRJkiRJkiRJkiRJkiRJ0rZt27ZtmyRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJ0rZt27Ztk7ZtkiRJkiRJkiRJkiRJkiRJkrZt27ZtkyRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRpkiRJ0rZt27ZNkiRJkiRJkiRJkiRJkiRJkiRJkrZt2yRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRtkyRJkrZt2zZJkiRJkiRJkiRJkiRJkiRJkiRJkrRtkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkyRJkrRt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRpmyRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27ZtmyRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJ26Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJ2yRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkiRJ2yRJ27Zt27ZJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJmyRJ2rZt2yZJkrZt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJmyRJ2rZt2yRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkyRJ0rZtmyRJkqRN2rZt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJ0rZtkyRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJ0rZtkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkiRJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkiRJkqRtmyRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkiRJkqRtmyRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJkqRtkqRt2yRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJkiRJ0rZtkqRt2yRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJkiRJkiRJkiRJkrZJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJ0rZtkqRt2yZJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27ZtmyRJkiRJkiRJkiRJkiRJkqRt2yRt27Ztm7Rt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJ2rZtkqRt2yZJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkrRt2zZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJ2rZtkrRt2zZJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkrRt2zZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJ2rZtk7Zt27ZNkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkrZt2zZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJ27ZJ27Zt27Zt27ZNkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJ0rZt2zZt27Zt27Zt27Zt27ZtmyRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZtkiRJ2zZJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRt2zZt27Zt27Zt27Zt27ZtmyRJ27Zt27Zt27Zt27Zt0rZt27Zt27Zt27Zt27Zt27ZtkiRp2yZJ27Zt27Zt27Zt27Zt27Zt27Zt2yZJkrZt27Zt27Zt27Zt2yZJkiRJkqRt27Zt2yZp27Zp27Zt27Zt27Zt27Ztm7Zt27Zt27Zt27Zt27ZNkrRt27Zt27Zt27Zt27Zt27ZtkiRp2yZJ27Zt27Zt27Zt27Zt27Zt27ZtmyRJkqRt27Zt27Zt27Zt2yRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27Zt27Zt27ZtkiRp2yZJ27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRp27Zt27Zt27Zt2yZJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27Zt27Zt27ZtkiRt2yZJ27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJ0rZt27Zt27ZJ2zZJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkrRt27Zt27Zt27Zt27Zt27ZtkyRt2yZJ27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkrRt27Zt2zRJ0rZNkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZN0rZt27Zt27Zt27Zt27Zt27Ztk6Rt2yZJ27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkqRt27ZtmyRJkrZNkiRJkiRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2zZJ2rZt27ZJ2rZt27Rt2yZJ27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRt27ZtkyRJkiRJmyRJkiRJkiRp27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2yZJ2rZt2yZJkrZt27Zt2yZJ27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRp27ZtkyRJkiRJ2yRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27Zt27Zt27ZtmyRt27Zt27Zt27Zt27Zt2yRJ0rZt2yZJkrRt27Zt2zZJ27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJ27ZtkiRJkiRJ2yZJkiRJkiRJkrRt27Zt27Zt27Zt27Zt27Zt27Zt27ZNkiRp27Zt27Zt27Zt27Zt2yRJ0rZt2yRJkrRt27Zt2zZJ27Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJ27ZtkiRJkiRJ2yZJkiRJkiRJkiRt27Zt27Zt27Zt27Zt27Zt27Zt27ZJ0iRJkqRt27Zt27Zt27Zt2yRJ0rZt2yRJkrRt27Zt2zZJ27Zt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJ27ZtkiRJkiRJ2iZJkiRJkiRJkiRpm7Zt27Zt27Zt27Zt27Zt27Zt2zZJ0iRJkiRt27Zt27Zt27Zt2yRJ2rZt2yRJkqRt27Zt27ZJ27Zt27Zt27Zt27Zt27Zt27ZtkyRJkiRJkiRp27ZtkiRJkiRJ2iRJkiRJkiRJkiRJm7Zt27Zt27Zt27Zt27Zt27Zt2yZJkrRJkiRp27Zt27Zt27Zt2yZJ27Zt2yRJkqRt27Zt27ZN27Zt27Zt27Zt27Zt27Zt27Zt2yZJkiRJkiRt27ZtkiRJkiRJ2iRJkiRJkiRJkiRJ0rRt27Zt27Zt27Zt27Zt27Zt2yRJkqRNkiRJ27Zt27Zt27Zt2yZp27Zt2yRJkqRt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRt27ZtkyRJkiRJkiRJ2jZJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27ZtmyRJkiRNkiRJ27Zt27Zt27Zt27Zt27Zt2yRJkiRt27Zt27Zt27Zt27Zt27ZN2rZt27Zt27Zt27ZNkiRJkqRt27ZtmyRJkiRJkiRJ2jZJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27ZtmyRJ2qRNkiRJ2rZt27Zt27Zt27Zt27ZtmyRJkiRt27Zt27Zt27Zt27ZtmyRJ0rZt27Zt27Zt27ZNkiRJkrRt27Zt2yRJkiRJkiRJ2jZJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27ZtkyRp27ZJkiRJ0rZt27Zt27Zt27Zt27ZtmyRJkiRt27Zt27Zt27Zt27ZtkiRJ0rZt27Zt27Zt27ZNkiRJkrZt27Zt2yRJkiRJkiRJ2zZJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27ZtkyRp2zZJkiRJ0rZt27Zt27Zt27Zt27ZtmyRJkiRp27Zt27Zt27Zt27ZNkiRJ2rZt27Zt27ZtkyRJkiRJ2rZt27Zt2yRJkiRJkiRJ2yZJkiRJkiRJkqZt27Zt27Zt27Zt27Zt27ZNkqRt2yZJkiRJkrZt27Zt27Zt27Zt27ZtkiRJkiRp27Zt27Zt27Zt27ZNkiRJ27Zt27Zt27ZNkiRJkiRJ27Zt27Zt2yRJkiRJkiRJmiRJkiRJkiRJkrZt27Zt27Zt27Zt27Zt27ZJkjZJkiRJkiRJkrRt27Zt27Zt27Zt27ZtkiRJkiRJ27Zt27Zt27Zt27ZNkiRp2yRt27Zt27ZJkiRJkrZN0rZt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkrZt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkrRt27Zt27Zt27Zt27ZNkiRJkiRJ27Zt27Zt27Zt27ZtmyRp2yRp27Zt27ZJkiRJ2rZNkrRt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkqRt2zZJ2rZt27Zt27ZNkiRJkiRJ2rZt2rZt27Zt27Zt2zZt2yRp27Zt2zZJkiRJ2rZtk6Rt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRt2zZJ0rZt27Zt27ZJkiRJkiRJ2rZN0rZt27Zt27Zt27ZtmyRp27Zt2zZJkiRJ27Ztm6Rt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkrRt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRt2zZJkrZt27Zt27ZJkiRJkiRJkiRJ0rZt27Zt27Zt27ZtkiRt27Zt2zZJkiRp27Zt2yZt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkrRt2zZp27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRp2yZJkrRt27Zt27ZJkiRJkiRJkiRJ0rZt27Zt27Zt27ZtkiRt27Zt2yZJkiRp27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJkqZt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRp2yZJkrRt27Zt27ZJkiRJkiRJkiRJ0rZt27Zt27Zt27ZtkqRt27Zt2yRJkiRp27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJ0qZt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRp2yZJkqRt27Zt27ZNkiRJkiRJkiRJ0rZt27Zt27Zt27Ztk7Zt27ZtmyRJkiRt27Zt27Zt27Zt2yZJkiRJkiRJkiRJkiRJkiRJ2qZt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRp2yZJkqRt27Zt27ZtkiRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27ZtkyRJkiRt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRJ2rRt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRp2yRJkqRt27Zt27ZtmyRJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27ZtkyRJkiRt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkiRpm7Rt27Zt27Zt27Zt27Zt27ZtkiRJkiRJkiRJkiRJmyRJkqRt27Zt27Zt2zZJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27ZtkiRJkqRt27Zt27Zt27Zt2yRJkiRJkiRJkiRJkiRJkrRNm7Zt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27ZJkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27ZtkiRJkrZt27Zt27Zt2zZJ0iRJ2yZJkiRJkiRJkiRJkiRJ2rZt27Zt27Zt27Zt27Zt27ZNkiRJkiRJkiRJkiRJkiRJkqRt27Zt27Zt27ZNkiRJkiRJ0rZt27Zt27Zt27Zt27Zt27ZJkiRJ2rZt27Zt27Zt2yZJkrZt2zZJkiRJkiRJkiRJkiRJ27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkiRJkiRpmyRJkqRt27Zt27Zt27ZtkiRJkiRJkrZt27Zt27Zt27Zt27Zt27ZJkiRJ27Zt27Zt27Zt2yZJkrZt27ZtkiRJkiRJkiRJkqRt27Zt27Zt27Zt27Zt27Zt27ZJkiRJkiRJkqRt27Zt2yRJkqRt27Zt26Rt27ZtkiRJkiRJkrZt27Zt27Zt27Zt27Zt2zZJkiRJ27Zt27Zt27Zt2yZJkrZN0rZt2yZJkiRJkiRJkrRtmzZp27Zt27Zt27Zt27Zt27ZtkiRJkiRJkrZt27Zt2yZJkrRt27Zt27Rt27ZtkiRJkiRJkrRt27Zt27Zt27Zt27Zt2zZJkiRJ27Zt27Zt27Zt2yRJkrZJ0rZt27ZJkiRJkiRJkrRt07ZJ27Zt27Zt27Zt27Zt27ZtkiRJkiRJ0rZt27Zt2zZJkrZt27Zt27Zt27ZtkyRJkiRJkqRt27Zt27Zt2yRJkrRt27ZJkiRp27Zt27Zt27Zt2yRJkrZN07Zt27ZJkiRJkiRJkrRt2rZN27Zt27Zt27Zt27Zt27ZtkiRJkiRJ0rZt27Zt27ZJkrZt27Zt27Zt27ZtkyRJkiRJkrRt";
// kanta/mut6q-havop2/geles/hapaga.ts
const SKULPTABESTOJ = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECSJEmSJEmSJEkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEiSJEmSJEmSJEkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEiSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEiSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEiSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAJEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAJEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEiSJEmSJEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECSJEmSJEmSJEmSJEmSJEkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQJEmSJEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAJEmSJEmSJEmSJEmSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAJEmSJEmSJEmSJEgSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJEmSJEmSJEmSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEiSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2zYAAAAAAAAAAAAAAAAAAAAAAAAAAECSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27YBAAAAAAAAAAAAAAAAAAAAAAAAAECSJEmSJEkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27ZtAAAAAAAAAAAAAAAAAAAAAAAAAACQJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt27ZtAwAAAAAAAAAAAAAAAAAAAAAAAACAJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt27ZtGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALBt27Zt2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALZt27Zt2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwLZt27Zt2wAAALBtGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBtAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2LZt27Zt2wAA27Zt27YNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALZtAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2LZt27Zt2wBg27Zt27ZtGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27ZtAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2LZt27Zt24Zt27Zt27Zt2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2LZt27Zt27Zt27ZtGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2LZt27Zt27Zt27Zt27Zt27Zt27ZtAAAAAAAAAAAAAAAAAAAAAAAAAAAMwLZt27Zt27Zt27Zt27Zt2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27Zt27Zt27Zt27Zt27Zt27Zt2wYAAAAAAAAAAAAAAAAAAAAA27Zt27Zt27Zt27Zt27Zt27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2wAAAAAAAAAA2LZt27Zt27Zt27Zt27Zt27Zt27Zt27YBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2wAAALZt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27YNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27YNAAAAAABg27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2wYAAAAAALBt27Zt27ZtAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27YBAAAAAAAAAABg27Zt27Zt27Zt27Zt27Zt27Zt27Zt27Zt2wYAAAAAAAAAAAAAALBt27ZtAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27YNAAAAAAAAAAAAAIBt27Zt27Zt27Zt27Zt27Zt27Zt27YBAAAAAAAAAAAAAAAAAAAA27ZtGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27YNAAAAAAAAAAAAAAAAALZt27Zt27Zt27Zt27Zt27ZtAwAAAAAAAAAAAAAAAAAAAAAA2LZtGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27ZtAAAAAAAAAAAAAAAAAAAA27Zt27Zt27Zt27Zt2wAAAAAAAAAAAAAAAAAAAAAAAAAAALZt2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27ZtAAAAAAAAAAAAAAAAAAAAAABg27Zt27Zt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALZt2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27YNAAAAAAAAIEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALBt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt27Zt27YNAAAAAACAJEmSJEmSJEmSJEkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt27Zt27YBAAAAAACQJEmSJEmSJEmSJEmSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27Zt27YBAAAAAACSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27Zt27YBAAAAAACSJEmSJEmSJEmSJEmSJEkCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27Zt27YBAAAAAECSJEmSJEmSJEmSJEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27YBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27Zt2zYAAAAAAECSJEmSJEmSJEmSJEmSJEmSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27YBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27Zt2wYAAAAAAECSJEmSJEmSJEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27Zt2wAAAAAAAEiSJEmSJEmSJEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27ZtGwAAAAAAAEiSJEmSJEmSJEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt27ZtGwAAAAAAAEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt27ZtGwAAAAAAAEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt27Zt27ZtAwAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt27Zt27ZtAwAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt24Zt27ZtAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt24Bt27YNAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wBs2wYAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt2zYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs27Zt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg27Zt2wYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBt2wAAAAAAAAAAAAAAJEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA27Zt2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABs2wAAAAAAAAAAAACAJEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwLZtGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABg2wAAAAAAAAAAAACAJEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABsAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGwAAAAAAAAAAAACAJEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgGwAAAAAAAAAAAACAJEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgGwAAAAAAAAAAAACAJEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgGwAAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgGwAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgGwAAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABsAwAAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABsAwAAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAABsAyQAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkgBsAyQAAAAAAAAAAAAAIEmSJEmSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACRJkgBsAyQAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACRJkoBtACQAAAAAAAAAAAAAAEiSJEmSJEmSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgCRJkoBtgCQAAAAAAAAAAAAAAECSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCRJkgAAgCQAAAAAAAAAAAAAAACSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkiRJkgQAkCQBAAAAAAAAAAAAAACSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAkiRJkiRJkiQBAAAAAAAAAAAAAACSJEmSJEmSJEmSJEmSJEmSJAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAkiRJkiRJkiQBAAAAAAAAAAAAAAAAAEmSJEmSJEmSJEmSJEmSJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAkiRJkiRJkiQJAAAAAAAAAAAAAAAAAECSJEmSJEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIkiRJkiRJkiRJAAAAAAAAAAAAAAAAAACSJEmSJEmSJEmSJAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIAgBJkiRJkiRJkiRJEgAAAAAAAAAAAAAAAAAAJEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIkiRJkiRJkiRJkiRJkgQAAAAAAAAAAAAAAAAAIEmSJEmSJEmSBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJEgAAAAAAAAAAAAAAAEkCIEmSJEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiQJAAAAAAAAAAAAAAAAAEkSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIkgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACRJkgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgCRJkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCRJkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCRJEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkiRJEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAABAkiRJAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgQAgAQAAAAAAAAAAAAAAAAAAAAAACBJkgQAAAAAAABAkiRJAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQAAAAAAAAAAAAAAAAAAAAAkiRJkiRJkgBIAABIkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQJAAAAAAAAAAAAAAAAACRJkiRJkiRJkiRJAgBJkiQJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQBAAAAAAAAAAAAkiRJkiRJkiRJkiRJEiBJkiQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQJAAAAAAAAAABIkiRJkiRJkiRJkiRJkiRJkiQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAgAAAAAAgCRJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgAAAAAAkiRJkiRJkiRJkiRJkiRJkiQJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgQAAABAkiRJkiRJkiRJkiRJkiRJkiQJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQAAABIkiRJkiRJkiRJkiRJkiRJkiQJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQBACBJkiRJkiRJkiRJkiRJkiRJkiQJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQJACRJkiRJkiRJkiRJkiRJkiRJkiQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQJkCRJkiRJkiRJkiRJkiRJkiRJkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRBkiRJkiRJkiRJkiRJkiRJkiRJAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQAgCRJkiRJkiRJkiRJkiRJkiRJAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIkgRIkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiQAAABJkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgQAAABIkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkgAAAABIkiRJkiRJkiRJkiRJkiRJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJEgAAAABAkiRJkiRJkiRJkiRJkiQJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJkiRJAgAAAAAAkiRJkiRJkiRJkiRJkiQJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgCRJkiRJkiRJkiRJkiRJkgRIkiRJkiRJkiRJkiRJAAAAAAAAkCRJkiRJkiRJkiRJkiQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACRJkiRJkiRJkiRJkiRJAABAkiRJkiRJkiRJAgAAAAAAAAAAACRJkiRJkiRJkiRJkiQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJkiRJkiRJkiRJkgAAAAAAgCRJkiRJkiQBAAAAAAAAAAAAAABJkiRJkiRJkiRJkgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAkiRJkiRJkiQJAAAAAAAAAAAAkCQJkgAAAAAAAAAAAAAAAAAAkCRJkiRJkgQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCQJkCRJAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
// kanta/k2fe/fkabe.ts
function xaha(t) {
	return t * t * (3 - 2 * t);
}
function baz2Tona(lo, hi, v) {
	return xaha(Math.max(0, Math.min(1, (v - lo) / (hi - lo))));
}
function katmullRom(p0, p1, p2, p3, t) {
	const t2 = t * t, t3 = t2 * t;
	return .5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
function fiksuQox2n2k(v, n) {
	const n1 = n - 1;
	return v < 0 ? 0 : v > n1 ? n1 : v;
}
function bikubaPx01o(qox2n2k, n, fx, fz) {
	const i0 = Math.floor(fx), j0 = Math.floor(fz);
	const u = fx - i0, v = fz - j0;
	const c0 = fiksuQox2n2k(i0 - 1, n), c1 = fiksuQox2n2k(i0, n);
	const c2 = fiksuQox2n2k(i0 + 1, n), c3 = fiksuQox2n2k(i0 + 2, n);
	const r0 = fiksuQox2n2k(j0 - 1, n) * n, r1 = fiksuQox2n2k(j0, n) * n;
	const r2 = fiksuQox2n2k(j0 + 1, n) * n, r3 = fiksuQox2n2k(j0 + 2, n) * n;
	return katmullRom(katmullRom(qox2n2k[r0 + c0], qox2n2k[r0 + c1], qox2n2k[r0 + c2], qox2n2k[r0 + c3], u), katmullRom(qox2n2k[r1 + c0], qox2n2k[r1 + c1], qox2n2k[r1 + c2], qox2n2k[r1 + c3], u), katmullRom(qox2n2k[r2 + c0], qox2n2k[r2 + c1], qox2n2k[r2 + c2], qox2n2k[r2 + c3], u), katmullRom(qox2n2k[r3 + c0], qox2n2k[r3 + c1], qox2n2k[r3 + c2], qox2n2k[r3 + c3], u), v);
}
// skek2/p6kpu/weh2ruva.ts
const weh2Ruva = (weh2) => "#" + weh2.toString(16).padStart(6, "0");
// skek2/p6kpu/haweh2.ts
function veb6qaiWeh2(weh2) {
	if (weh2 === 0xffffff || weh2 === 0) return weh2;
	return weh2 & 0xf8f8f8;
}
function veb6qaiWeh2Ruva(weh2) {
	return weh2Ruva(veb6qaiWeh2(weh2));
}
function veb6qaiWeh2Kek(kek) {
	return kek & 248;
}
function veb6qaiW2d2(cento) {
	const cacaja = Math.round(Math.max(0, Math.min(1, cento)) * 255);
	if (cacaja <= 0) return 0;
	if (cacaja >= 255) return 1;
	return veb6qaiWeh2Kek(cacaja) / 255;
}
function veb6qaiCss(css) {
	const s2banani = css.trim();
	const kpapa = /^rgba?\(([^)]+)\)$/i.exec(s2banani);
	if (kpapa) {
		const hakek = kpapa[1].split(",").map((kek) => kek.trim());
		return `rgba(${veb6qaiWeh2Kek(Math.max(0, Math.min(255, Math.round(Number(hakek[0])))))},${veb6qaiWeh2Kek(Math.max(0, Math.min(255, Math.round(Number(hakek[1])))))},${veb6qaiWeh2Kek(Math.max(0, Math.min(255, Math.round(Number(hakek[2])))))},${hakek[3] === void 0 ? 1 : veb6qaiW2d2(Number(hakek[3]))})`;
	}
	const kpapa6 = /^#([0-9a-f]{6})$/i.exec(s2banani);
	if (kpapa6) return veb6qaiWeh2Ruva(parseInt(kpapa6[1], 16));
	const kpapa8 = /^#([0-9a-f]{6})([0-9a-f]{2})$/i.exec(s2banani);
	if (kpapa8) {
		const weh2 = veb6qaiWeh2(parseInt(kpapa8[1], 16));
		const cento = veb6qaiW2d2(parseInt(kpapa8[2], 16) / 255);
		return `rgba(${weh2 >> 16 & 255},${weh2 >> 8 & 255},${weh2 & 255},${cento})`;
	}
	const kpapa3 = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(s2banani);
	if (kpapa3) {
		const weh2Xaqadi = parseInt(kpapa3[1] + kpapa3[1], 16);
		const weh2Sost2 = parseInt(kpapa3[2] + kpapa3[2], 16);
		const weh2Tlakak = parseInt(kpapa3[3] + kpapa3[3], 16);
		return veb6qaiWeh2Ruva(weh2Xaqadi << 16 | weh2Sost2 << 8 | weh2Tlakak);
	}
	return css;
}
function kf2Veb6qaiKs2bu() {
	if (typeof CanvasGradient === "undefined") return;
	const kozunuSkek = CanvasGradient.prototype;
	if (kozunuSkek.veb6qai) return;
	const xaqadi = kozunuSkek.addColorStop;
	kozunuSkek.addColorStop = function(raqa, weh2) {
		xaqadi.call(this, raqa, veb6qaiCss(weh2));
	};
	kozunuSkek.veb6qai = true;
}
kf2Veb6qaiKs2bu();
function hunanuWeh2(weh2, h6kuniKek = 1) {
	const havepat6ni = Math.max(0, Math.min(15, Math.round(h6kuniKek))) * 16;
	const kozui = havepat6ni > 0 && weh2 === 0xffffff ? 0xf8f8f8 : veb6qaiWeh2(weh2);
	const qar6xe = (sovo) => Math.max(0, (kozui >> sovo & 255) - havepat6ni);
	return qar6xe(16) << 16 | qar6xe(8) << 8 | qar6xe(0);
}
// skek2/p6kpu/mut6q-haweh2.ts
function xetoh2Qox2n2k(xi, zi) {
	let k2w2kKek = xi * 2683120 + zi * 2676968 | 0;
	k2w2kKek = (k2w2kKek ^ k2w2kKek >>> 13) * 4759592;
	return ((k2w2kKek ^ k2w2kKek >>> 16) >>> 0) / 4294967296;
}
function k2w2k(pukazSefini, pukazL6da) {
	const ix = Math.floor(pukazSefini), iz = Math.floor(pukazL6da);
	const fx = pukazSefini - ix, fz = pukazL6da - iz;
	const k2w2kSaxe = xetoh2Qox2n2k(ix, iz), k2w2kK2fe = xetoh2Qox2n2k(ix + 1, iz);
	const k2w2kSost2 = xetoh2Qox2n2k(ix, iz + 1), k2w2kTlakak = xetoh2Qox2n2k(ix + 1, iz + 1);
	const fxXaha = xaha(fx);
	const fzXaha = xaha(fz);
	return k2w2kSaxe + (k2w2kK2fe - k2w2kSaxe) * fxXaha + (k2w2kSost2 - k2w2kSaxe) * fzXaha + (k2w2kSaxe - k2w2kK2fe - k2w2kSost2 + k2w2kTlakak) * fxXaha * fzXaha;
}
const T6LIMAHAWEH2 = {
	fe1afSaxe: new Color(4749416),
	fe1afTlakak: new Color(5802104),
	nex2caFe1af: new Color(5802104),
	t6keq: new Color(8943720),
	t6keqHunanu: new Color(hunanuWeh2(8943720, 2)),
	jufu: new Color(2111560),
	tlutsu: new Color(4749416),
	qacacu: new Color(5802104),
	tlutsubaz2: new Color(4751496),
	c23u: new Color(5804184),
	fas: new Color(9996408),
	camutsa: new Color(3692640),
	xana: new Color(0xd8e0e0),
	kzi3a: new Color(0xa8b8c0),
	k6h6T6lima: new Color(5259328),
	k6h6K6k: new Color(6312016),
	k6h6T6keq: new Color(7364704),
	k6h6Kozunu: new Color(4206640)
};
const TSASAVEM2 = SKULPTAAKVANIVELO;
function hunanuKkaxte(haga) {
	return Math.max(0, Math.min(1, (haga - 1 / 8) / .75));
}
function qacepu01(vem2Kek) {
	return vem2Kek < 0 ? 0 : vem2Kek > 1 ? 1 : vem2Kek;
}
new Color(4749416), new Color(5802104), new Color(6854792), new Color(7907464), new Color(8958096), new Color(0x98b888), new Color(0xa8c088), new Color(0xb8c080), new Color(0xc8c878);
new Color(0xd8c870);
function mut6qWeh2(natakatomasai, h, pukazSefini, pukazL6da, haga, vem2Fn, fasVem2 = .75) {
	const haweh2 = T6LIMAHAWEH2;
	const tsasaKek = .5 + .25 * (2 * k2w2k(pukazSefini / 4096, pukazL6da / 4096) - 1);
	let weh2Xaqadi = haweh2.fe1afSaxe.r, weh2Sost2 = haweh2.fe1afSaxe.g, weh2Tlakak = haweh2.fe1afSaxe.b;
	let vem2Kek = qacepu01(tsasaKek);
	weh2Xaqadi += (haweh2.fe1afTlakak.r - weh2Xaqadi) * vem2Kek;
	weh2Sost2 += (haweh2.fe1afTlakak.g - weh2Sost2) * vem2Kek;
	weh2Tlakak += (haweh2.fe1afTlakak.b - weh2Tlakak) * vem2Kek;
	vem2Kek = qacepu01((h - 512) / 1408) * 1 / 2;
	weh2Xaqadi += (haweh2.nex2caFe1af.r - weh2Xaqadi) * vem2Kek;
	weh2Sost2 += (haweh2.nex2caFe1af.g - weh2Sost2) * vem2Kek;
	weh2Tlakak += (haweh2.nex2caFe1af.b - weh2Tlakak) * vem2Kek;
	const hunanu = hunanuKkaxte(haga);
	vem2Kek = hunanu * 1 / 4;
	weh2Xaqadi += (haweh2.t6keqHunanu.r - weh2Xaqadi) * vem2Kek;
	weh2Sost2 += (haweh2.t6keqHunanu.g - weh2Sost2) * vem2Kek;
	weh2Tlakak += (haweh2.t6keqHunanu.b - weh2Tlakak) * vem2Kek;
	vem2Kek = Math.max(qacepu01((haga - .5) / .25), qacepu01((h - 1408) / 1280) * 3 / 4);
	weh2Xaqadi += (haweh2.t6keq.r - weh2Xaqadi) * vem2Kek;
	weh2Sost2 += (haweh2.t6keq.g - weh2Sost2) * vem2Kek;
	weh2Tlakak += (haweh2.t6keq.b - weh2Tlakak) * vem2Kek;
	const h6kuniVem2 = qacepu01((h - 2304) / 768);
	if (h6kuniVem2 > 0) {
		vem2Kek = h6kuniVem2 * (1 - qacepu01((haga - .75) / .5));
		weh2Xaqadi += (haweh2.xana.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.xana.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.xana.b - weh2Tlakak) * vem2Kek;
		vem2Kek = h6kuniVem2 * hunanu * 1 / 4;
		weh2Xaqadi += (haweh2.kzi3a.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.kzi3a.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.kzi3a.b - weh2Tlakak) * vem2Kek;
	}
	const pukazXetoh2 = (k2w2k(pukazSefini / 1024, pukazL6da / 1024) - .5) * 16;
	const teru = h - (vem2Fn ? vem2Fn(pukazSefini, pukazL6da) : TSASAVEM2);
	const qun2 = 1 - qacepu01((haga - .25) / .5);
	if (teru > 0) {
		vem2Kek = qacepu01((64 - teru + pukazXetoh2) / 64) * qun2 * fasVem2;
		weh2Xaqadi += (haweh2.fas.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.fas.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.fas.b - weh2Tlakak) * vem2Kek;
		vem2Kek = qacepu01((32 - teru + pukazXetoh2) / 32) * 1 / 4 * qun2;
		weh2Xaqadi += (haweh2.qacacu.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.qacacu.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.qacacu.b - weh2Tlakak) * vem2Kek;
		vem2Kek = qacepu01((96 - teru + pukazXetoh2) / 96) * 1 / 4;
		weh2Xaqadi += (haweh2.tlutsu.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.tlutsu.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.tlutsu.b - weh2Tlakak) * vem2Kek;
	} else {
		const prof = Math.max(0, -teru + pukazXetoh2);
		const hagaPukaz = qacepu01((1 - haga) / 1.5);
		vem2Kek = qacepu01((32 - prof) / 32) * 1 / 2;
		weh2Xaqadi += (haweh2.fas.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.fas.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.fas.b - weh2Tlakak) * vem2Kek;
		vem2Kek = Math.min(64, prof) * (1 - hagaPukaz) / 128;
		weh2Xaqadi += (haweh2.camutsa.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.camutsa.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.camutsa.b - weh2Tlakak) * vem2Kek;
		const profPukaz = qacepu01(prof / 96) * hagaPukaz;
		weh2Xaqadi += (haweh2.tlutsubaz2.r - weh2Xaqadi) * profPukaz;
		weh2Sost2 += (haweh2.tlutsubaz2.g - weh2Sost2) * profPukaz;
		weh2Tlakak += (haweh2.tlutsubaz2.b - weh2Tlakak) * profPukaz;
		vem2Kek = qacepu01((prof - 64) / 128) * hagaPukaz;
		weh2Xaqadi += (haweh2.camutsa.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.camutsa.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.camutsa.b - weh2Tlakak) * vem2Kek;
		vem2Kek = qacepu01((prof - 192) / 192);
		weh2Xaqadi += (haweh2.jufu.r - weh2Xaqadi) * vem2Kek;
		weh2Sost2 += (haweh2.jufu.g - weh2Sost2) * vem2Kek;
		weh2Tlakak += (haweh2.jufu.b - weh2Tlakak) * vem2Kek;
	}
	natakatomasai.r = weh2Xaqadi;
	natakatomasai.g = weh2Sost2;
	natakatomasai.b = weh2Tlakak;
	return natakatomasai;
}
// skek2/p6kpu/mapqoxa.ts
const QOXASUKF2QJ = [
	{
		ruva: "c2q",
		kp6te: "●",
		ksaka: "qoxaC2q"
	},
	{
		ruva: "t6hk2",
		kp6te: "◆",
		ksaka: "qoxaT6hk2"
	},
	{
		ruva: "qotawa",
		kp6te: "■",
		ksaka: "qoxaQotawa"
	}
];
const TAFKAQPAL6 = 3 / 8;
function qoxaPal6(qoxa, pal6) {
	return qoxa === "c2q" ? pal6 : pal6 * TAFKAQPAL6;
}
function qoxaTltani(qoxa, pal6) {
	if (qoxa === "c2q") return [];
	if (qoxa === "qotawa") return [
		[pal6, pal6],
		[-pal6, pal6],
		[-pal6, -pal6],
		[pal6, -pal6]
	];
	if (qoxa === "t6hk2") {
		const ka5ik = pal6 * Math.SQRT2;
		return [
			[ka5ik, 0],
			[0, ka5ik],
			[-ka5ik, 0],
			[0, -ka5ik]
		];
	}
	const h = pal6 * Math.sqrt(3) / 2;
	return [
		[0, pal6],
		[-h, -pal6 / 2],
		[h, -pal6 / 2]
	];
}
function qoxaBsej2kuq(qoxa, pal6) {
	const rc = qoxaPal6(qoxa, pal6);
	const santaKozuni = qoxa === "qotawa" || qoxa === "t6hk2" ? rc * Math.SQRT2 : 2 * rc;
	return qoxaTltani(qoxa, pal6).map((p) => {
		const d = Math.hypot(p[0], p[1]) || 64;
		return [p[0] * (1 - santaKozuni / d), p[1] * (1 - santaKozuni / d)];
	});
}
function pukazXiix2qKa5ik(tltani) {
	const n = tltani.length;
	const xiix2q = [];
	const haka5ik = [];
	for (let i = 0; i < n; i++) {
		const a = tltani[i], b = tltani[(i + 1) % n];
		const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
		const d = Math.hypot(mx, mz) || 64;
		xiix2q.push([mx / d, mz / d]);
		haka5ik.push(d);
	}
	return {
		xiix2q,
		haka5ik
	};
}
function pukazBsej2kuq(xiix2q, haka5ik, x, z) {
	for (let i = 0; i < xiix2q.length; i++) if (xiix2q[i][0] * x + xiix2q[i][1] * z > haka5ik[i] + 1 / 8) return false;
	return true;
}
const qoxaVepabok = /* @__PURE__ */ new Map();
function vefalQoxaVop2(qoxa, pal6) {
	const ca3aq = qoxa + "|" + pal6;
	let vop2 = qoxaVepabok.get(ca3aq);
	if (vop2 !== void 0) return vop2;
	const rc = qoxaPal6(qoxa, pal6);
	const tltani = qoxaTltani(qoxa, pal6);
	const { xiix2q, haka5ik } = pukazXiix2qKa5ik(tltani);
	vop2 = {
		rc,
		tltani,
		xiix2q,
		haka5ik,
		c2h2: qoxaBsej2kuq(qoxa, pal6)
	};
	qoxaVepabok.set(ca3aq, vop2);
	return vop2;
}
function ka5ikH6kuni(qoxa, pal6, tafkaq) {
	if (qoxa === "c2q") return pal6;
	const ux = Math.cos(tafkaq), uz = Math.sin(tafkaq);
	const { rc, tltani, xiix2q, haka5ik, c2h2 } = vefalQoxaVop2(qoxa, pal6);
	let plosteq = 0;
	for (let i = 0; i < tltani.length; i++) {
		const a = tltani[i], b = tltani[(i + 1) % tltani.length];
		const dx = b[0] - a[0], dz = b[1] - a[1];
		const determinanto = ux * dz - uz * dx;
		if (Math.abs(determinanto) < 8 ** -10) continue;
		const t = (a[0] * dz - a[1] * dx) / determinanto;
		if (t > plosteq && pukazBsej2kuq(xiix2q, haka5ik, ux * t, uz * t)) plosteq = t;
	}
	const rc2 = rc * rc;
	for (let saxeni = 0; saxeni < c2h2.length; saxeni++) {
		const c2h2Vop2 = c2h2[saxeni];
		const phaka = ux * c2h2Vop2[0] + uz * c2h2Vop2[1];
		const c2w2q = phaka * phaka - (c2h2Vop2[0] * c2h2Vop2[0] + c2h2Vop2[1] * c2h2Vop2[1]) + rc2;
		if (c2w2q < 0) continue;
		const t = phaka + Math.sqrt(c2w2q);
		if (t > plosteq && pukazBsej2kuq(xiix2q, haka5ik, ux * t, uz * t)) plosteq = t;
	}
	return plosteq;
}
function h6kuniQoxa(qoxa, pal6, x, z) {
	const r = Math.hypot(x, z);
	if (r < 8 ** -10) return -ka5ikH6kuni(qoxa, pal6, 0);
	return r - ka5ikH6kuni(qoxa, pal6, Math.atan2(z, x));
}
function bsej2kuqQoxa(qoxa, pal6, x, z) {
	return h6kuniQoxa(qoxa, pal6, x, z) <= 0;
}
// kanta/mut6q-havop2/bal2.ts
const Habal2 = [{
	s2kanta: "geles",
	ksaka: "Geles bal2",
	kxe: true,
	qoxa: "t6hk2",
	pal6: 24576
}];
// kanta/mut6q-havop2/bal2-s2kanta.ts
function vefalQoxaSukf2q() {
	try {
		const ruva = new URLSearchParams(window.location.search).get("qoxa");
		if (ruva && QOXASUKF2QJ.some((sukf2q) => sukf2q.ruva === ruva)) return ruva;
	} catch {}
	return null;
}
function kxeBal2() {
	const kxeVop2 = Habal2.find((vop2) => vop2.kxe) ?? Habal2[0];
	const qoxa = vefalQoxaSukf2q();
	return qoxa ? {
		...kxeVop2,
		qoxa
	} : kxeVop2;
}
// kanta/gawe/bole-s2kanta.ts
const GAWEKIIFBAL2 = [
	[
		"ᶅſ",
		"w",
		"ⱱ̥"
	],
	[
		"ſן",
		"p",
		"p"
	],
	[
		"ſȷ",
		"f",
		"ɸ"
	],
	[
		"ʃ",
		"b",
		"ɸˠ"
	],
	[
		"ŋᷠ",
		"m",
		"m̥"
	],
	[
		"ɽ͑ʃ'",
		"r",
		"ɾ̪̥"
	],
	[
		"j͑ʃ'",
		"v",
		"θ"
	],
	[
		"ɭʃ",
		"t",
		"t"
	],
	[
		"ɭ(",
		"d",
		"s̪"
	],
	[
		"ſᶘ",
		"1",
		"ts"
	],
	[
		"j͑ʃ",
		"s",
		"s"
	],
	[
		"}ʃ",
		"n",
		"n̥"
	],
	[
		"ſ̀ȷ",
		"3",
		"tɬ"
	],
	[
		"j͐ʃ",
		"l",
		"ɬ"
	],
	[
		"ſɭˬ",
		"5",
		"kʂ"
	],
	[
		"ſɭ,",
		"z",
		"ʂ"
	],
	[
		"ɭl̀",
		"j",
		"ɟ̥̆"
	],
	[
		"ſɟ",
		"c",
		"c"
	],
	[
		"ı],",
		"x",
		"ç"
	],
	[
		"ſ͕ȷ",
		"y",
		"ɲ̥"
	],
	[
		"ſ͔ɭ",
		"g",
		"xʲ"
	],
	[
		"ſɭ",
		"k",
		"k"
	],
	[
		"֭ſɭ",
		"h",
		"x"
	],
	[
		"ſ͕ɭ",
		"q",
		"ŋ̥"
	],
	[
		"ȏſן",
		"p'",
		"ʘ"
	],
	[
		"ȏɭʃ'",
		"v'",
		"ǀ"
	],
	[
		"ȏſ̀ȷ",
		"l'",
		"ǁ"
	],
	[
		"ȏſɟ",
		"c'",
		"ǂ"
	],
	[
		"ȏɭʃ",
		"t'",
		"ǃ"
	],
	[
		"ȏŋᷠ",
		"m'",
		"ʘ̃"
	],
	[
		"ȏ}ʃ'",
		"nv'",
		"ǀ̃"
	],
	[
		"ȏoͩſ̀ȷ",
		"nl'",
		"ǁ̃"
	],
	[
		"ȏſ͕ȷ",
		"y'",
		"ǂ̃"
	],
	[
		"ȏ}ʃ",
		"n'",
		"ǃ̃"
	],
	[
		"ꞁȷ̀",
		"",
		""
	],
	[
		"⺓",
		"piise",
		"pɪ̈sɛ"
	]
];
const C2H2BAL2 = [
	[
		"п́",
		"w",
		"ⱱ̥"
	],
	[
		"ɘ",
		"p",
		"p"
	],
	[
		"ʞ",
		"f",
		"ɸ"
	],
	[
		"ɀ",
		"b",
		"ɸˠ"
	],
	[
		"c̭",
		"m",
		"m̥"
	],
	[
		"ƣ̋",
		"r",
		"ɾ̪̥"
	],
	[
		"ⰱ",
		"v",
		"θ"
	],
	[
		"ƨ",
		"t",
		"t"
	],
	[
		"ԏ͕",
		"d",
		"s̪"
	],
	[
		"ꝛ̗",
		"1",
		"ts"
	],
	[
		"ɔ˞",
		"s",
		"s"
	],
	[
		"c̗",
		"n",
		"n̥"
	],
	[
		"ŋ",
		"3",
		"tɬ"
	],
	[
		"ͷ̗",
		"l",
		"ɬ"
	],
	[
		"ɯ",
		"5",
		"kʂ"
	],
	[
		"ƴ",
		"z",
		"ʂ"
	],
	[
		"ᴎ",
		"j",
		"ɟ̥̆"
	],
	[
		"ᴜ̭",
		"c",
		"c"
	],
	[
		"ᶗ‹",
		"x",
		"ç"
	],
	[
		"ⱷ̮̀",
		"y",
		"ɲ̥"
	],
	[
		"ɴ",
		"g",
		"xʲ"
	],
	[
		"ƽ",
		"k",
		"k"
	],
	[
		"ᴜ̩",
		"h",
		"x"
	],
	[
		"ȝ",
		"q",
		"ŋ̥"
	],
	[
		"ɘȏ",
		"p'",
		"ʘ"
	],
	[
		"ⱷ᷐ȏ",
		"v'",
		"ǀ"
	],
	[
		"ŋȏ",
		"l'",
		"ǁ"
	],
	[
		"ᴜ̭ȏ",
		"c'",
		"ǂ"
	],
	[
		"ƨȏ",
		"t'",
		"ǃ"
	],
	[
		"c̭ȏ",
		"m'",
		"ʘ̃"
	],
	[
		"c̏ȏ",
		"nv'",
		"ǀ̃"
	],
	[
		"ŋoͩȏ",
		"nl'",
		"ǁ̃"
	],
	[
		"ⱷ̮̀ȏ",
		"y'",
		"ǂ̃"
	],
	[
		"c̗ȏ",
		"n'",
		"ǃ̃"
	],
	[
		"ꞇ",
		"i",
		"i"
	],
	[
		"ɔ",
		"e",
		"ɛ"
	],
	[
		"ᴜ",
		"a",
		"a"
	],
	[
		"w",
		"u",
		"ə"
	],
	[
		"ɹ",
		"2",
		"ɪ̈"
	],
	[
		"ɜ",
		"o",
		"ɤ"
	],
	[
		"э",
		"6",
		"ɑ"
	],
	[
		"ɔⅎ",
		"0",
		"ɛ̃"
	],
	[
		"ɜⅎ",
		"7",
		"ɤ̃"
	],
	[
		"эⅎ",
		"4",
		"ɑ̃"
	],
	[
		"ᴜꞇ",
		"ai",
		"ə"
	]
];
const KNAK2FE = {
	ts: "1",
	ii: "2",
	tl: "3",
	au: "4",
	kz: "5",
	aa: "6",
	ou: "7",
	eu: "0"
};
const NEKALAKNAK2FE = {};
for (const [s2bana, k2fe] of Object.entries(KNAK2FE)) NEKALAKNAK2FE[k2fe] = s2bana;
const KAK2IPA = Array.from(new Set([...GAWEKIIFBAL2, ...C2H2BAL2].map(([, , ipa]) => ipa).filter(Boolean))).sort((kekXaqa, kekP2sa) => kekP2sa.length - kekXaqa.length || (kekXaqa < kekP2sa ? -1 : 1));
const KAK2GK = Array.from(new Set([...GAWEKIIFBAL2, ...C2H2BAL2].map(([gk]) => gk).filter(Boolean))).sort((kekXaqa, kekP2sa) => kekP2sa.length - kekXaqa.length || (kekXaqa < kekP2sa ? -1 : 1));
function kaltokS2bana(s2banani, kekS2kanta) {
	const kekCatsara = [];
	let kek = 0;
	while (kek < s2banani.length) {
		let b6kewe = false;
		for (const s2banaKek of kekS2kanta) if (s2banani.startsWith(s2banaKek, kek)) {
			kekCatsara.push(s2banaKek);
			kek += s2banaKek.length;
			b6kewe = true;
			break;
		}
		if (!b6kewe) {
			kekCatsara.push(s2banani[kek]);
			kek++;
		}
	}
	return kekCatsara;
}
const BAL2EO = {
	"ⱱ̥": "v",
	"p": "p",
	"ɸ": "f",
	"ɸˠ": "fĥ",
	"m̥": "m",
	"ɾ̪̥": "r",
	"θ": "z",
	"t": "t",
	"s̪": "sh",
	"ts": "c",
	"s": "s",
	"n̥": "n",
	"tɬ": "tl",
	"ɬ": "l",
	"kʂ": "kr",
	"ʂ": "ĝ",
	"ɟ̥̆": "j",
	"c": "ĉ",
	"ç": "ŝ",
	"ɲ̥": "nj",
	"xʲ": "ĥj",
	"k": "k",
	"x": "ĥ",
	"ŋ̥": "nk",
	"ʘ": "p",
	"ǀ": "t",
	"ǁ": "kl",
	"ǂ": "ĉ",
	"ǃ": "t",
	"ʘ̃": "mp",
	"ǀ̃": "nt",
	"ǁ̃": "nkl",
	"ǂ̃": "nĉ",
	"ǃ̃": "nt",
	"i": "i",
	"ɛ": "e",
	"a": "a",
	"ə": "eŭ",
	"ɪ̈": "u",
	"ɤ": "o",
	"ɑ": "aŭ",
	"ɛ̃": "en",
	"ɤ̃": "on",
	"ɑ̃": "an",
	"pɪ̈sɛ": "puse"
};
const BAL2EN = {
	"ⱱ̥": "w",
	"p": "p",
	"ɸ": "h",
	"ɸˠ": "f",
	"m̥": "m",
	"ɾ̪̥": "r",
	"θ": "th",
	"t": "t",
	"s̪": "s",
	"ts": "ts",
	"s": "s",
	"n̥": "n",
	"tɬ": "tl",
	"ɬ": "lh",
	"kʂ": "krh",
	"ʂ": "rh",
	"ɟ̥̆": "y",
	"c": "ch",
	"ç": "sh",
	"ɲ̥": "ny",
	"xʲ": "hy",
	"k": "k",
	"x": "kh",
	"ŋ̥": "ng",
	"ʘ": "p",
	"ǀ": "tsk",
	"ǁ": "kl",
	"ǂ": "k",
	"ǃ": "t",
	"ʘ̃": "mp",
	"ǀ̃": "ntsk",
	"ǁ̃": "nkl",
	"ǂ̃": "nk",
	"ǃ̃": "nt",
	"i": "i",
	"ɛ": "e",
	"a": "a",
	"ə": "uh",
	"ɪ̈": "ih",
	"ɤ": "o",
	"ɑ": "aw",
	"ɛ̃": "en",
	"ɤ̃": "on",
	"ɑ̃": "an",
	"pɪ̈sɛ": "pisseh"
};
const GAWEBAL2OJ = {
	eo: BAL2EO,
	en: BAL2EN,
	ja: {
		"ⱱ̥": "ワ",
		"p": "プ",
		"ɸ": "フ",
		"ɸˠ": "フ",
		"m̥": "ム",
		"ɾ̪̥": "ル",
		"θ": "ス",
		"t": "ト",
		"s̪": "ス",
		"ts": "ツ",
		"s": "ス",
		"n̥": "ヌン",
		"tɬ": "トル",
		"ɬ": "ラ",
		"kʂ": "クル",
		"ʂ": "シ",
		"ɟ̥̆": "ユ",
		"c": "チ",
		"ç": "シ",
		"ɲ̥": "ニュ",
		"xʲ": "ヒ",
		"k": "ク",
		"x": "ホ",
		"ŋ̥": "ン",
		"ʘ": "プ",
		"ǀ": "ツ",
		"ǁ": "クル",
		"ǂ": "ク",
		"ǃ": "ト",
		"ʘ̃": "ンプ",
		"ǀ̃": "ンツ",
		"ǁ̃": "ンクル",
		"ǂ̃": "ンク",
		"ǃ̃": "ント",
		"i": "イ",
		"ɛ": "エ",
		"a": "ア",
		"ə": "ア",
		"ɪ̈": "ウ",
		"ɤ": "オ",
		"ɑ": "アー",
		"ɛ̃": "エン",
		"ɤ̃": "オン",
		"ɑ̃": "アン",
		"pɪ̈sɛ": "プセ"
	},
	km: {
		"ⱱ̥": "វ",
		"p": "ព",
		"ɸ": "ផ",
		"ɸˠ": "ភ",
		"m̥": "ម",
		"ɾ̪̥": "រ",
		"θ": "ថ",
		"t": "ត",
		"s̪": "ស្ស",
		"ts": "ត្ស",
		"s": "ស",
		"n̥": "ន",
		"tɬ": "ត្ល",
		"ɬ": "ល",
		"kʂ": "ក្រ",
		"ʂ": "ហ្រ",
		"ɟ̥̆": "យ",
		"c": "ច",
		"ç": "ឆ",
		"ɲ̥": "ញ",
		"xʲ": "ខ",
		"k": "ក",
		"x": "ហ",
		"ŋ̥": "ង",
		"ʘ": "ប",
		"ǀ": "ទ្ស",
		"ǁ": "គ្ល",
		"ǂ": "ជ",
		"ǃ": "ទ",
		"ʘ̃": "ម្ប",
		"ǀ̃": "ញ្ជ",
		"ǁ̃": "ង្ល",
		"ǂ̃": "ង្ជ",
		"ǃ̃": "ន្ទ",
		"i": "ី",
		"ɛ": "េ",
		"a": "ា",
		"ə": "ឺ",
		"ɪ̈": "ិ",
		"ɤ": "ុ",
		"ɑ": "៏",
		"ɛ̃": "េំ",
		"ɤ̃": "ុំ",
		"ɑ̃": "ំ",
		"pɪ̈sɛ": "ពឺសេ"
	}
};
const JAGOJŪON = {
	k: {
		a: "カ",
		i: "キ",
		ɛ: "ケ",
		ɤ: "コ"
	},
	s: {
		a: "サ",
		i: "シ",
		ɛ: "セ",
		ɤ: "ソ"
	},
	t: {
		a: "タ",
		i: "チ",
		ɛ: "テ",
		ɤ: "ト"
	},
	n: {
		a: "ナ",
		i: "ニ",
		ɛ: "ネ",
		ɤ: "ノ"
	},
	h: {
		a: "ハ",
		i: "ヒ",
		ɛ: "ヘ",
		ɤ: "ホ"
	},
	m: {
		a: "マ",
		i: "ミ",
		ɛ: "メ",
		ɤ: "モ"
	},
	y: {
		a: "ヤ",
		i: "イ",
		ɛ: "イェ",
		ɤ: "ヨ"
	},
	r: {
		a: "ラ",
		i: "リ",
		ɛ: "レ",
		ɤ: "ロ"
	},
	w: {
		a: "ワ",
		i: "ウィ",
		ɛ: "ウェ",
		ɤ: "ウオ"
	},
	p: {
		a: "パ",
		i: "ピ",
		ɛ: "ペ",
		ɤ: "ポ"
	}
};
const JAKETUX2PA = {
	k: ["gojūon", "k"],
	c: ["yōon", "チ"],
	t: ["gojūon", "t"],
	ɸ: ["foreign", "フ"],
	x: ["gojūon", "h"],
	ç: ["yōon", "シ"],
	m: ["gojūon", "m"],
	m̥: ["gojūon", "m"],
	s: ["gojūon", "s"],
	n: ["gojūon", "n"],
	n̥: ["gojūon", "n"],
	ɬ: ["gojūon", "r"],
	ɟ̥̆: ["gojūon", "y"],
	ⱱ̥: ["gojūon", "w"],
	xʲ: ["yōon", "ヒ"],
	p: ["gojūon", "p"],
	θ: ["gojūon", "s"],
	kʂ: ["kʂ", "ク"],
	ts: ["foreign", "ツ"],
	ɾ̪̥: ["gojūon", "r"],
	ɲ̥: ["yōon", "ニ"],
	tɬ: ["tɬ", "ト"]
};
function katakanaX2pa(roll) {
	const [pudal, kozui] = roll;
	let x2pa;
	if (pudal === "gojūon") x2pa = { ...JAGOJŪON[kozui] };
	else if (pudal === "yōon") x2pa = {
		a: kozui + "ャ",
		i: kozui,
		ɛ: kozui + "ェ",
		ɤ: kozui + "ョ"
	};
	else if (pudal === "foreign") x2pa = {
		a: kozui + "ァ",
		i: kozui + "ィ",
		ɛ: kozui + "ェ",
		ɤ: kozui + "ォ"
	};
	else if (pudal === "kʂ") x2pa = {
		a: kozui + "シャ",
		i: kozui + "シ",
		ɛ: kozui + "シェ",
		ɤ: kozui + "ショ"
	};
	else if (pudal === "tɬ") x2pa = {
		a: kozui + "ラ",
		i: kozui + "リ",
		ɛ: kozui + "レ",
		ɤ: kozui + "ロ"
	};
	else x2pa = {};
	x2pa["ɑ"] = x2pa["a"] + "ー";
	return x2pa;
}
const JAKKANABAL2 = {};
for (const [ketu, roll] of Object.entries(JAKETUX2PA)) for (const [waja, kana] of Object.entries(katakanaX2pa(roll))) JAKKANABAL2[ketu + waja] = kana;
const JAKIPA = Array.from(/* @__PURE__ */ new Set([...KAK2IPA, ...Object.keys(JAKKANABAL2)])).sort((kekXaqa, kekP2sa) => kekP2sa.length - kekXaqa.length || (kekXaqa < kekP2sa ? -1 : 1));
const ENWAJAOJ = /* @__PURE__ */ new Set([
	"i",
	"ɛ",
	"a",
	"ə",
	"ɪ̈",
	"ɤ",
	"ɑ",
	"ɛ̃",
	"ɤ̃",
	"ɑ̃"
]);
const ENMALWAJAOJ = /* @__PURE__ */ new Set([
	"ɪ̈",
	"ɛ",
	"ə",
	"ɛ̃",
	"ɤ̃",
	"ɑ̃"
]);
const ENMALP2SANI = /* @__PURE__ */ new Set(["ɟ̥̆", "ⱱ̥"]);
function p2sani(ketu) {
	return ketu[0] + ketu;
}
function ipaAlEn(ipaaS2bana) {
	const kekCatsara = kaltokS2bana(ipaaS2bana, KAK2IPA);
	const vem2 = kekCatsara.length;
	const s2banaKekCatsara = kekCatsara.map((s2banaKek) => BAL2EN[s2banaKek] ?? s2banaKek);
	for (let kek = 0; kek < vem2 - 2; kek++) if (ENMALWAJAOJ.has(kekCatsara[kek]) && !ENWAJAOJ.has(kekCatsara[kek + 1]) && ENWAJAOJ.has(kekCatsara[kek + 2])) {
		if (!ENMALP2SANI.has(kekCatsara[kek + 1])) s2banaKekCatsara[kek + 1] = p2sani(s2banaKekCatsara[kek + 1]);
	}
	for (let kek = 0; kek < vem2; kek++) {
		const s2banaKek = kekCatsara[kek];
		const lakso = s2banaKek === "ɪ̈" || s2banaKek === "ə" || s2banaKek === "ɛ";
		if (!lakso && s2banaKek !== "i") continue;
		let kek2 = kek + 1;
		while (kek2 < vem2 && !ENWAJAOJ.has(kekCatsara[kek2])) kek2++;
		const runSefini = kek2 - kek - 1;
		const tlakakKon = kek2 >= vem2 && runSefini > 0;
		const xaqadiKon = runSefini > 0 ? kekCatsara[kek + 1] : null;
		const xaqadiBole = runSefini > 0 ? s2banaKekCatsara[kek + 1] : "";
		if (lakso) {
			const p2zuka = s2banaKek === "ɪ̈" ? "ih" : s2banaKek === "ə" ? "uh" : "eh";
			const c2na = s2banaKek === "ɪ̈" ? "i" : s2banaKek === "ə" ? "u" : "e";
			if (tlakakKon && xaqadiKon === "k") {
				s2banaKekCatsara[kek] = c2na;
				s2banaKekCatsara[kek + 1] = "ck";
			} else if (tlakakKon && xaqadiKon === "ŋ̥") s2banaKekCatsara[kek] = p2zuka;
			else if (tlakakKon) s2banaKekCatsara[kek] = c2na;
			else if (xaqadiBole.length >= 2) s2banaKekCatsara[kek] = c2na;
			else s2banaKekCatsara[kek] = p2zuka;
		} else if (tlakakKon && xaqadiKon === "k") s2banaKekCatsara[kek] = "ee";
		else if (tlakakKon && xaqadiKon === "ŋ̥") s2banaKekCatsara[kek] = "i";
		else if (tlakakKon) s2banaKekCatsara[kek] = "ee";
		else if (runSefini === 1) s2banaKekCatsara[kek] = "e";
		else s2banaKekCatsara[kek] = "i";
	}
	return s2banaKekCatsara.join("");
}
function ipaAlGawe(ipaaS2bana, lingvaS2kanta) {
	if (lingvaS2kanta === "en") return ipaAlEn(ipaaS2bana);
	const lingvaBal2 = { ...GAWEBAL2OJ[lingvaS2kanta] ?? {} };
	let kekS2kanta = KAK2IPA;
	if (lingvaS2kanta === "ja") {
		Object.assign(lingvaBal2, JAKKANABAL2);
		kekS2kanta = JAKIPA;
	}
	const kekCatsara = kaltokS2bana(ipaaS2bana, kekS2kanta);
	const s2banaKekCatsara = kekCatsara.map((s2banaKek) => lingvaBal2[s2banaKek] ?? s2banaKek);
	if (lingvaS2kanta === "km") for (let kek = 0; kek < kekCatsara.length; kek++) {
		if (kekCatsara[kek] !== "ʂ") continue;
		const wajaPen = kek + 1 < kekCatsara.length && ENWAJAOJ.has(kekCatsara[kek + 1]);
		const wajaXaqadi = kek === 0 || ENWAJAOJ.has(kekCatsara[kek - 1]);
		if (!wajaPen || !wajaXaqadi) s2banaKekCatsara[kek] = "រ";
	}
	if (lingvaS2kanta === "km" && kekCatsara.length && ENWAJAOJ.has(kekCatsara[0])) s2banaKekCatsara.unshift("អ");
	return s2banaKekCatsara.join("");
}
function gkAlIpa(gkaS2bana) {
	const qun2S2bana = gkaS2bana.replace(/[ʌ\s]+/g, "");
	const gkIpaBal2 = {};
	for (const [gk, , ipa] of [...GAWEKIIFBAL2, ...C2H2BAL2]) gkIpaBal2[gk] = ipa;
	return kaltokS2bana(qun2S2bana, KAK2GK).map((gk) => gkIpaBal2[gk] ?? gk).join("");
}
// kanta/s2cel2f/vula.ts
const s2k61oBal2 = /* @__PURE__ */ new Map();
const h6w6iCa1ara = /* @__PURE__ */ new Map();
let stih2Id = null;
let tlakakaiId = null;
function kf2S2k61o(id, tlak2H6w6i, tlak2Vasaka) {
	const kxe = s2k61oBal2.get(id);
	if (kxe) {
		if (tlak2H6w6i) h6w6iCa1ara.get(id).push(tlak2H6w6i);
		return kxe;
	}
	const kfe = document.getElementById(id);
	if (!kfe) throw new Error("j͑ʃɹ ɭʃɜ }ʃᴜ ʌ }ʃɹ ɭʃᴜ }ʃw ｡ " + id);
	h6w6iCa1ara.set(id, tlak2H6w6i ? [tlak2H6w6i] : []);
	function kobe() {
		if (!kfe.classList.contains("laqazi")) return;
		kfe.classList.remove("laqazi");
		if (stih2Id === id) stih2Id = null;
		tlak2Vasaka?.();
	}
	const s2k61o = {
		h6w6i() {
			if (kfe.classList.contains("laqazi")) return;
			const z2hakai = stih2Id;
			if (z2hakai && z2hakai !== id) {
				tlakakaiId = z2hakai;
				s2k61oBal2.get(z2hakai)?.kobe();
			} else tlakakaiId = null;
			stih2Id = id;
			kfe.classList.add("laqazi");
			tlak2Vasaka?.();
			for (const f of h6w6iCa1ara.get(id)) f();
		},
		pukxei() {
			if (!kfe.classList.contains("laqazi")) return;
			const ca12na = tlakakaiId && tlakakaiId !== id ? tlakakaiId : null;
			kfe.classList.remove("laqazi");
			if (stih2Id === id) stih2Id = null;
			tlakakaiId = null;
			tlak2Vasaka?.();
			if (ca12na) s2k61oBal2.get(ca12na)?.h6w6i();
		},
		kobe,
		tsekeH6w6ita: () => kfe.classList.contains("laqazi")
	};
	s2k61oBal2.set(id, s2k61o);
	document.getElementById(id + "Eliri")?.addEventListener("click", () => s2k61o.pukxei());
	kfe.addEventListener("click", (e) => {
		if (e.target === kfe) s2k61o.pukxei();
	});
	return s2k61o;
}
function k2reiVulaSefi(cal) {
	if (cal.defaultPrevented || cal.ctrlKey || cal.shiftKey || Math.abs(cal.deltaY) <= Math.abs(cal.deltaX)) return;
	for (let kfe = cal.target instanceof Element ? cal.target : null; kfe; kfe = kfe.parentElement) {
		if (kfe.scrollWidth <= kfe.clientWidth + 1) continue;
		const haxek2p2 = getComputedStyle(kfe);
		const gaweSefi = haxek2p2.writingMode;
		if (gaweSefi === "horizontal-tb" || !/auto|scroll/.test(haxek2p2.overflowX)) continue;
		const vem2 = cal.deltaMode === 2 ? cal.deltaY * kfe.clientWidth : cal.deltaMode === 1 ? cal.deltaY * 16 : cal.deltaY;
		const kozuSefi = kfe.scrollLeft;
		kfe.scrollLeft += gaweSefi.endsWith("-rl") ? -vem2 : vem2;
		if (kfe.scrollLeft === kozuSefi) continue;
		cal.preventDefault();
		return;
	}
}
document.addEventListener("wheel", k2reiVulaSefi, { passive: false });
// kanta/gawe/baskakefani/aih.ts
const AIH = {
	"hate2Aranis": "ꞁȷ̀ᴜƣ̋ ꞁȷ̀ᴜ }ʃꞇɔ˞",
	"hate2Kaxte": "ſɭᴜ ɭl̀ɹ ɭʃɔ",
	"ksakat2xaKaxte": "j͐ʃɜ ɭʃᴜ ʌ ꞁȷ̀ɹ ֭ſɭɹɔ˞ ⟅ j͐ʃᴜ ŋᷠɹⰱ ꞁȷ̀ᴜꞇ ʌ ſɭᴜ ı],ƨɔ",
	"ku3a": "ſɭw ſ̀ȷᴜ",
	"catsiinaKata": "ſɭᴜ ɭʃᴜ",
	"catsiinaH2se": "֭ſɭɹ j͑ʃɔ",
	"catsiinaHasoqte": "ſ͕ɭᴜ j͑ʃɜȝ ɭʃɔ",
	"catsiinaHelpo": "ſȷɔ ſɭ,ꞇ",
	"hate2Sxargxo": "}ʃᴜ j͐ʃᴜ",
	"b6tem2Subskribo": "ſɭᶗ‹ɔ ʌ j͑ʃ'ɔ ſןᴜȝ ⟅",
	"b6tem2Satalo": "j͑ʃ'ɔ ſןᴜȝ ʌ j͑ʃᴜ ɭʃᴜͷ̗ ⟅",
	"b6tem2Maha": "j͐ʃᴜɔ˞ ʌ j͐ʃɜ ɭʃᴜ ʌ ⺓ ʌ ŋᷠᴜ ֭ſɭᴜ ⟅",
	"cac2w2qNordo": "j͐ʃᴜȝ",
	"kamaH2se": "֭ſɭɹ j͑ʃɔ",
	"catlaqB6teq": "ʃэ ɭʃɔȝ",
	"kamaKata": "ſɭᴜ ɭʃᴜ",
	"catlaqHata": "WASD",
	"kamaSahax": "j͑ʃᴜ ֭ſɭᴜᶗ‹",
	"catlaqSahax": "Shift",
	"kamaPuha": "ſןw ֭ſɭᴜ",
	"catlaqKp6Qun2sai": "ſɭɘэ v ſ͕ɭw }ʃɹ j͑ʃᴜꞇ",
	"kamaKu3a": "ſɭw ſ̀ȷᴜ ʌ ſןᴜȝ",
	"catlaqKu3a": "E",
	"kamaBal2": "ʃᴜ j͐ʃɹ",
	"catlaqBal2": "M",
	"kamaSunta": "j͑ʃwc̗ ɭʃᴜ",
	"catlaqSunta": "Esc",
	"kamaQaqun2": "j͑ʃ'ɔ ſȷᴜͷ̗ ʌ ſᶘᴜ j͐ʃɹ",
	"catlaqPete": "ſןɔ",
	"kamaKaj2": "j͑ʃ'ɔ ſɭᴜ ɭl̀ɹ",
	"zeGeq": "ſ͔ɭɔȝ",
	"zeFsata": "ſȷɔ˞ᴜ ɭʃᴜ",
	"zeSabok": "j͑ʃᴜ ʃɜƽ",
	"hate2Bal2": "ʃᴜ j͐ʃɹ",
	"qoxaC2q": "ſɟɹȝ",
	"qoxaT6hk2": "ɭʃэᴜ̩ ſɭɹ",
	"qoxaQotawa": "ſ͕ɭɜ ɭʃᴜ ᶅſᴜ",
	"hate2Hak6h6": "ſɭэ ֭ſɭэ",
	"ksakat2xaHelpo": "j͑ʃп́ɔ ſɭᴜ ı],ƨɔ ʌ ſᶘᴜ j͐ʃɹ",
	"caxlefkakaiP2d2": "ſɭw ſ̀ȷᴜ ʌ ⺓ ʌ ŋᷠᴜ ɽ͑ʃ'ɔ ɽ͑ʃ'ɹ ⟅",
	"caxlefkakaiSunta": "j͑ʃwc̗ ɭʃᴜ ʌ ⺓ ʌ ŋᷠᴜ ɽ͑ʃ'ɔ ɽ͑ʃ'ɹ ⟅",
	"m7xFok0": "ı],ꞇƽ ꞁȷ̀ᴜꞇ ʌ ſȷɜƽ v ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ",
	"m7xFok1": "ɭʃȝɹ ᶅſᴜ j͑ʃᴜꞇ ʌ ſȷɜƽ v ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ",
	"m7xFok2": "ɭʃɜͷ̗ ı],w j͑ʃᴜꞇ ʌ ſȷɜƽ v ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ",
	"m7xTla0": "ɭʃɜ ſɭɹ j͑ʃᴜꞇ ʌ ſ̀ȷᴜ ɭʃɹ ᶅſᴜ",
	"m7xTla1": "ɭʃɹƽ ꞁȷ̀ᴜꞇ ʌ ſ̀ȷᴜ ɭʃɹ ᶅſᴜ",
	"m7xTla2": "j͐ʃᴜ ŋᷠɹⰱ ꞁȷ̀ᴜꞇ ʌ ſ̀ȷᴜ ɭʃɹ ᶅſᴜ",
	"m7xPik0": "ſןꞇƽ ʌ j͑ʃɔ ſ̀ȷɔ ı],ͷ̗ɔʞ v ſןɹɔ˞ ꞁȷ̀ᴜꞇ",
	"m7xFok0Lac2": "ſᶘэ ſȷэ v ſȷɹ ŋᷠᴜ j͑ʃᴜꞇ ⟅ ı],ꞇƽ ꞁȷ̀ᴜꞇ ʌ ſȷɜƽ ſ͔ɭɹ ɭl̀э ⟅",
	"m7xFok1Lac2": "ſ͕ɭwȝ ʌ ſᶘᴜ ֭ſɭᴜͷ̗ ʌ ſɭᴜͷ̗ ʌ ɭʃȝɹ ᶅſᴜ ⟅",
	"m7xFok2Lac2": "ſ͕ɭwȝ ʌ ֭ſɭᴜ ſ͕ɭw ʌ ſᶘᴜ ֭ſɭᴜͷ̗ ｡ ɭʃɜͷ̗ ı],w ｡ ɭʃȝɹ ᶅſᴜ ｡ ſ̀ȷɔ ı],ͷ̗ɔʞ ⟅",
	"m7xTla0Lac2": "ſ͕ɭwȝ ʌ ֭ſɭᴜ ſ͕ɭw ʌ ſᶘᴜ ֭ſɭᴜͷ̗ ｡ ſ̀ȷᴜ ſɭɔͷ̗ ｡ ſɭɜ ſᶘɹᶗ‹ ｡ ſᶘᴜ j͑ʃᴜ v ſ͔ɭɔ ſןɹ j͑ʃᴜꞇ ⟅",
	"m7xTla1Lac2": "ſ͕ɭwȝ ʌ ֭ſɭᴜ ſ͕ɭw ʌ ſᶘᴜ ֭ſɭᴜͷ̗ ｡ ɭʃɹƽ ｡ ſɟɔ ɭl̀ɹ ｡ ſɭɜ ſᶘɹᶗ‹ ｡ ſᶘᴜ j͑ʃᴜ v ſ͔ɭɔ ſןɹ j͑ʃᴜꞇ ⟅",
	"m7xTla2Lac2": "ſ͕ɭwȝ ʌ ֭ſɭᴜ ſ͕ɭw ʌ ſᶘᴜ ֭ſɭᴜͷ̗ ｡ ſɭᶗ‹ɹ j͐ʃᴜ ŋᷠɹⰱ ｡ ſɭɜ ſᶘɹᶗ‹ ｡ ſɟᴜ̩ɔ ɭl̀ɹ v ֭ſɭᴜ }ʃɔ j͑ʃᴜꞇ ⟅",
	"m7xPik0Lac2": "ſᶘᴜ j͑ʃᴜ j͑ʃᴜꞇ ʌ j͐ʃᴜ ſɟɹ ⟅ ſɭɔ˞ɜƴ ʌ ſɭᴜ j͑ʃᴜ ʌ ı],ꞇͷ̗ ꞁȷ̀ᴜꞇ ʌ j͐ʃᴜ ſɟɹ ⟅",
	"vepaqHunaqKap2": "ſɭᴜ ſןɹ",
	"vepaqHunaqGeqqa": "ſɭᴜ ſ͔ɭɔȝ",
	"vepaqHunaqKasafeo": "ſɭᴜ j͑ʃᴜ ſȷɔ",
	"vepaqHunaqStacioxipo": "ſɭᴜ ſɭˬᴜ j͑ʃɔ ı],ᴜƴ",
	"vepaqHunaqTuro": "ſןᴜȝ ᶅſw ſɭɹ",
	"vepaqHunaqSanktejo": "j͑ʃɜ j͑ʃƨɹ",
	"vepaqS2kantaKap2": "j͑ʃᴜ j͑ʃ'ɔ ſɭᴜ ſןɹ ⟅",
	"vepaqS2kantaGeqqa": "ꞁȷ̀ɹ ſɭꞇ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ʌ j͑ʃᴜ ſ͔ɭɔȝ ⟅",
	"vepaqS2kantaKasafeo": "j͑ʃᴜ ſɭɔ˞w j͐ʃ ʌ j͑ʃᴜ j͑ʃᴜ ſȷɔ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ⟅",
	"vepaqS2kantaStacioxipo": "j͑ʃᴜ ı],ᴜ ɽ͑ʃ'ᴜȝ ʌ ɽ͑ʃ'ᴜ ſ͕ɭᴜ ⟅",
	"vepaqS2kantaTuro": "ᶅſw ſɭɹ ʌ ſןᴜȝ ⟅",
	"vepaqS2kantaSanktejo": "j͑ʃɜ j͑ʃƨɹ ⟅",
	"thalaTanek": "ɭʃᴜ }ʃɔƽ",
	"thalaT6hk2": "ɭʃэᴜ̩ ſɭɹ",
	"thalaK2x2": "ſɭɹ ֭ſɭɹ",
	"thalaCeh2": "ſɟɔ ֭ſɭɹ",
	"thalaVepaqHunaq": "֭ſɭᴜ ı],ɔ",
	"thalaRaqa": "ɽ͑ʃ'ᴜ ſ͕ɭᴜ",
	"vepaqKsaka0": "ꞁȷ̀ᴜƣ̋ ꞁȷ̀ꞇ ŋᷠᴜ }ʃɹ",
	"vepaqKsaka1": "ſɭᴜ ſןɹ",
	"vepaqKsaka2": "ſɭᴜ ᶅſw ſɭɹ",
	"vepaqKsaka3": "ſɭэᴜ̩ ſןɹ",
	"vepaqKsaka4": "ſɭɔⰱ",
	"vepaqKsaka5": "ſɟɹƽ ꞁȷ̀ᴜ }ʃw",
	"vepaqKsaka6": "ɭʃэ ſɭɔȝ",
	"vepaqKsaka7": "ſɟꞇȝ",
	"vepaqKsaka8": "ſɭᴜ ſɟɔ",
	"vepaqKsaka9": "ſȷɹ ŋᷠɹ",
	"vepaqKsaka10": "֭ſɭɹɔ˞",
	"vepaqKsaka11": "ı],ᴜȝ",
	"vepaqKsaka12": "ŋᷠᴜ ֭ſɭᴜ",
	"vepaqKsaka13": "ſᶘꞇ ɭl̀ɔ",
	"vepaqKsaka14": "ɭl̀ᴜ ſ͕ɭɜ",
	"vepaqKsaka15": "j͐ʃᴜ ŋᷠɹⰱ",
	"vepaqKsaka16": "j͑ʃɹ ı],w",
	"vepaqKsaka17": "ſɭэ j͑ʃꞇ",
	"vepaqKsaka18": "j͑ʃɜ ſᶘɹ",
	"vepaqKsaka19": "֭ſɭc̗ɔ ı],ɜ",
	"vepaqKsaka20": "ſɭɹⰱ",
	"vepaqKsaka21": "ſ͔ɭɹ ʃɹ ɭʃɔ",
	"vepaqKsaka22": "ſɟᴜ ſᶘɔ ɭl̀ɹȝ",
	"vepaqKsaka23": "ſȷwɔ˞",
	"vepaqKsaka24": "ſɟᴜ j͑ʃɜȝ ɭʃɔ",
	"vepaqKsaka25": "ŋᷠɔ ſ̀ȷɔʞ",
	"vepaqKsaka26": "ᶅſɜ ſ͔ɭɜͷ̗",
	"vepaqKsaka27": "ſɭɔ j͐ʃc̭ᴜ",
	"vepaqKsaka28": "}ʃɜ ſɭɜƴ",
	"vepaqKsaka29": "ɭ(ɜ ŋᷠɜ ı],ᴜ",
	"vepaqKsaka30": "ɭ(ɜ ŋᷠɜ ſȷɔ",
	"vepaqKsaka31": "ſɭᴜɘ ꞁȷ̀ᴜ ſɟɔ",
	"vepaqKsaka32": "ſɭᴜ ɭ(ᴜͷ̗",
	"vepaqKsaka33": "ſɭᴜ ſɭˬᴜ j͑ʃɔ ı],ᴜƴ",
	"hate2Inqoxa": "ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ",
	"ariaInqoxaCatsiina": "ſ͕ɭᴜ j͑ʃ'ɜ ſןɹ",
	"ariaPukxeiCatsiina": "}ʃɔ ſɟɔ ſ̀ȷɔ",
	"cax2lPaq": "ſןᴜȝ",
	"m7x": "ŋᷠɜⅎᶗ‹",
	"cax2lHapudal": "ɭ(ᴜͷ̗",
	"cax2lHaskek2": "j͑ʃƽɔ ſɭɹ",
	"hateT6lima": "ɭʃэ j͐ʃꞇ ŋᷠᴜ",
	"hateIikzehziisla": "ꞁȷ̀ɹ ſɭˬɔ ֭ſɭƴɹ j͑ʃͷ̗ᴜ",
	"hateSkek2": "j͑ʃƽɔ ſɭɹ",
	"skek2Kaj2": "j͑ʃɹ ſɭᴜ ɭl̀ɹ",
	"skek2S2kantaKaj2": "j͐ʃᴜ̩ᴜ j͐ʃ ʌ ꞁȷ̀ɹ j͑ʃɹ ſᶘɹ ʌ j͑ʃп́ɔ ſɟɔ ɭl̀ɔ ʌ j͑ʃɹ ſɭᴜ ɭl̀ɹ ⟅",
	"skek2Kaj2Kozunu": "j͐ʃᴜ ŋᷠɹⰱ ꞁȷ̀ᴜꞇ ʌ ſɭᴜ ɭl̀ɹ",
	"skek2S2kantaKaj2Kozunu": "ꞁȷ̀ɹ ſɭʞɔƴ ʌ j͑ʃп́ɔ j͐ʃᴜ ŋᷠɹⰱ ʌ j͑ʃɹ ſɭᴜ ɭl̀ɹ ⟅",
	"skek2Kofa": "ſɭɜ ſȷᴜ",
	"skek2S2kantaKofa": "ſɭɜ ſȷᴜ ʌ ꞁȷ̀ɹ ſɟᴜ ſɟᴜ ſןɹ ⟅",
	"hatePaga": "ſןᴜ ſ͔ɭᴜ",
	"pudalLiixkupukai": "j͐ʃɹᶗ‹ ſɭw ſןwƽ ꞁȷ̀ᴜꞇ",
	"pudalS2kantaLiixkupukai": "ı],ɔ ſɭᴜȝ ʌ ſɭw ſןwƽ ꞁȷ̀ᴜͷ̗ ʌ j͑ʃᴜ ֭ſɭᴜƽ ʌ j͐ʃɹᶗ‹ ʌ ꞁȷ̀ɹ ſɭɔƽ ʌ j͑ʃп́ɔ ſɟᴜ ɭl̀ᴜ ⟅",
	"pudalLiixcaxlefai": "j͐ʃɹᶗ‹ ſɟᴜ ı],ͷ̗ɔʞ ꞁȷ̀ᴜꞇ",
	"pudalS2kantaLiixcaxlefai": "ʃэȝ ꞁȷ̀ᴜꞇ ʌ j͐ʃɹᶗ‹ ʌ ꞁȷ̀ɹ ֭ſɭэ ſɭэ ʌ j͑ʃп́ɔ ɭʃᴜ ᶅſᴜ ⟅",
	"pudalPleŭrobrakia": "j͐ʃɹᶗ‹ j͐ʃᴜ ſןw ֭ſɭᴜ j͑ʃᴜꞇ",
	"pudalS2kantaPleŭrobrakia": "ŋᷠɹ ŋᷠɹ j͐ʃ ʌ ʃэ j͑ʃᴜꞇ ʌ j͐ʃɹᶗ‹ ʌ ꞁȷ̀ɹ ſɭɔ˞эⅎ ʌ j͑ʃп́ɔ j͑ʃᴜ ֭ſɭᴜƽ ʌ j͑ʃп́ɔ ſןɹ j͑ʃᴜ ⟅",
	"pudalTq2wa": "ſ͕ɭᴜ ɭʃɹ ᶅſᴜ",
	"pudalS2kantaTq2wa": "ᶅſɹ ɭ(ɹ ʌ j͑ʃп́ɔ ſȷɔ ɭl̀ɹ ʌ ſɭᴜ ſɭ,ɔ ⟅",
	"pudalTolxu": "ɭʃɜͷ̗ ı],w",
	"pudalS2kantaTolxu": "ſ͕ɭwȝ ꞁȷ̀ᴜͷ̗ ʌ j͑ʃᴜ ֭ſɭᴜƽ ꞁȷ̀ᴜͷ̗ ʌ ſɟᴜ ɭl̀ᴜ j͑ʃᴜꞇ ʌ }ʃᴜ j͑ʃᴜ̭ɔ ʌ ſ͔ɭᴜ ɭʃᴜ ſɭᴜƽ ⟅",
	"pudalNeĝotemek": "ɭʃɔ ŋᷠɔƽ",
	"pudalS2kantaNeĝotemek": "}ʃɹ ɭʃᴜ ʌ ſɭэ j͑ʃꞇ j͐ʃ ʌ ı],ᴜ }ʃᴜ j͑ʃᴜꞇ ʌ ſɭэ ſɭɔ ⟅",
	"pudalJosce": "ɭl̀ɜ ı],ᴜ̭ɔ",
	"pudalS2kantaJosce": "ſןᴜ ſ͔ɭᴜ ʌ ꞁȷ̀ɹ }ʃᴜ j͑ʃᴜ̭ɔ ʌ j͑ʃп́ɔ ſɭᴜ j͑ʃ'ᴜ ⟅ ꞁȷ̀ɜ ɭl̀э ſɟɔ j͐ʃɹ ⟅ ſןᴜ ɽ͑ʃ'ᴜ j͐ʃ ʌ ɭʃᴜ }ʃɔƽ ꞁȷ̀ᴜꞇ ʌ ſ͔ɭɔ ſןᴜ ʌ ɭl̀э ſɭɔ˞ɜ ſɭɜ ⟅ ɭl̀э ɭʃɔƴ ʌ ſ͕ɭwȝ ꞁȷ̀ᴜͷ̗ ʌ ɭʃᴜ ᶅſᴜ j͑ʃᴜꞇ ʌ j͐ʃᴜ ſןɔȝ ⟅",
	"pudalTp2kaKuntoqu": "ɭʃɘɹ ſɭᴜ v ſɭwc̗ ɭʃɜȝ ꞁȷ̀ᴜꞇ",
	"pudalS2kantaTp2kaKuntoqu": "ſᶘᴜ ɭʃᴜ ʌ ſ͔ɭᴜ ſᶘᴜ ʌ ꞁȷ̀ɹ j͑ʃƽɔȝ ꞁȷ̀ᴜͷ̗ ʌ ꞁȷ̀ɹ }ʃᴜ ɽ͑ʃ'ɹ j͑ʃᴜ ⟅",
	"pudalTp2kaF2m2su": "ɭʃɘɹ ſɭᴜ v ſȷɹ ŋᷠɹ j͑ʃᴜꞇ",
	"pudalS2kantaTp2kaF2m2su": "j͑ʃɔ ſȷꞇ j͐ʃ ʌ ſ͔ɭᴜ ſᶘᴜ ʌ ꞁȷ̀ɹ ſɭᴜ ſɟᴜ ⟅",
	"pudalTp2kaSozasu": "ɭʃɘɹ ſɭᴜ v j͑ʃɜ ſɭ,ᴜ j͑ʃᴜꞇ",
	"pudalS2kantaTp2kaSozasu": "j͑ʃ'ƽɹʞ ꞁȷ̀ᴜͷ̗ ʌ ᶅſw ſɭɹ j͐ʃ ʌ ſ͔ɭᴜ ſᶘᴜ ʌ ꞁȷ̀ɹ ſɭᴜ ſɟᴜ ⟅",
	"pudalTp2kaTintaj2su": "ɭʃɘɹ ſɭᴜ v ɭʃꞇc̗ ɭʃᴜ ɭl̀ɹ j͑ʃᴜꞇ",
	"pudalS2kantaTp2kaTintaj2su": "j͑ʃᴜ ֭ſɭᴜƽ ʌ ɭʃꞇc̗ ɭʃᴜ ɭl̀ɹ ⟅",
	"pudalTp2kaM2m2": "ɭʃɘɹ ſɭᴜ v ŋᷠɹ ŋᷠɹ",
	"pudalS2kantaTp2kaM2m2": "ŋᷠɹ ŋᷠɹ j͐ʃ ʌ ᶅſɹ ɭ(ɹ ʌ ſ͔ɭᴜ ſᶘᴜ ʌ ꞁȷ̀ɹ ȏɭʃɜ ᶅſɔ ɭʃɔ j͐ʃ ʌ ꞁȷ̀ɹ j͐ʃɹ ɭʃɹ ⟅",
	"pudalTp2kaVehposu": "ɭʃɘɹ ſɭᴜ v j͑ʃ'ɔᴜ̩ ſןɜ j͑ʃᴜꞇ",
	"pudalS2kantaTp2kaVehposu": "j͑ʃᴜ ֭ſɭᴜƽ ʌ j͐ʃɹ ɭʃɹ ⟅",
	"pudalPhane": "ſןᴜ̩ᴜ }ʃɔ",
	"pudalS2kantaPhane": "ſ͕ɭɜ ı],ᴜ j͑ʃᴜꞇ ʌ ı],ɔ ſɭᴜȝ ʌ ſɟᴜ ı],ɔ ŋᷠᴜ j͐ʃ ʌ ſןw ſȷɹ j͐ʃ ʌ ֭ſɭƽɜ j͑ʃᴜꞇ ʌ ſןᴜ ſ͔ɭᴜ ʌ ֭ſɭэ ſɭэ ʌ j͑ʃп́ɔ ɭl̀э j͑ʃɜ j͑ʃƨɹ ⟅",
	"pudalPha3e": "ſןᴜ̩ᴜ ſ̀ȷɔ",
	"pudalS2kantaPha3e": "ŋᷠɹ ŋᷠɹ ʌ ſןᴜ ſ͔ɭᴜ ʌ ꞁȷ̀ɹ ſɭc̗ɔ ſɟɔ ʌ j͑ʃп́ɔ ɭʃᴜ ᶅſᴜ j͐ʃ ʌ ꞁȷ̀ɹ j͐ʃᴜ ſןɔȝ ʌ j͑ʃп́ɔ j͑ʃʞᴜ j͑ʃᴜ ʌ j͑ʃп́ɔ ꞙɭɿɔ ⟅",
	"hateXa3e": "ı],ᴜ ſ̀ȷɔ",
	"pudalBetulo": "j͐ʃᴜ ŋᷠɹⰱ",
	"pudalS2kantaBetulo": "j͑ʃ'ɔ ſ͔ɭɹ ɭl̀э ʌ ſɭɔ ֭ſɭw ʌ ſɟɔ ⟅",
	"pudalLariko": "ɭʃᴜ ſɭɔ˞ᴜͷ̗",
	"pudalS2kantaLariko": "j͑ʃ'ɔ ſɟɔ ɭl̀ɔ ʌ j͑ʃͷ̗ᴜʞ ʌ ſɟɔ ⟅",
	"pudalTlexlefhxakai": "ſ̀ȷɔ ı],ͷ̗ɔʞ v ֭ſɭᶗ‹ᴜƽ ꞁȷ̀ᴜꞇ",
	"pudalS2kantaTlexlefhxakai": "֭ſɭᶗ‹ᴜƽ ꞁȷ̀ᴜꞇ ʌ ſ̀ȷɔ ı],ͷ̗ɔʞ ⟅ ꞁȷ̀ɜ j͑ʃ'ᴜ ſᶘᴜ ֭ſɭᴜͷ̗ ⟅",
	"pudalTlexlefp2sai": "ſ̀ȷɔ ı],ͷ̗ɔʞ v ſןɹɔ˞ ꞁȷ̀ᴜꞇ",
	"pudalS2kantaTlexlefp2sai": "ŋᷠɜ ı],ᴜ ſ̀ȷɔ j͑ʃᴜꞇ j͑ʃ ʌ ı],ɔ ſɭᴜȝ ʌ ı],ᴜ ʃɔ ʌ j͑ʃп́ɔ ſןᴜ j͐ʃэ ʌ ſ̀ȷɔ ı],ͷ̗ɔʞ ʌ ꞁȷ̀ɹ ſןꞇƽ ⟅",
	"pudalXabe": "ı],ᴜ ʃɔ",
	"pudalS2kantaXabe": "j͐ʃᴜ̩ᴜ ʌ ı],ᴜ ſ̀ȷɔ ʌ ɭl̀э ſɭɜ ſɭ,w ⟅",
	"pudalAsfaXabeBuk2": "ſ̀ȷɔ ı],ͷ̗ɔʞ v ı],ᴜ ʃɔ j͑ʃᴜꞇ • ʃw ſɭɹ",
	"pudalS2kantaAsfaXabeBuk2": "ı],ɔ ſɭᴜȝ ʌ ı],ᴜ ʃɔ j͐ʃ ʌ ŋᷠɹ ŋᷠɹ ʌ ſ̀ȷɔ ı],ͷ̗ɔʞ ⟅",
	"pudalAsfaXabeWuk2": "ſ̀ȷɔ ı],ͷ̗ɔʞ v ı],ᴜ ʃɔ j͑ʃᴜꞇ • ᶅſw ſɭɹ",
	"pudalS2kantaAsfaXabeWuk2": "ı],ɔ ſɭᴜȝ ʌ ı],ᴜ ʃɔ j͐ʃ ʌ ᶅſw ſɭɹ ʌ ſ̀ȷɔ ı],ͷ̗ɔʞ ⟅",
	"pudalAsfaXabeCel2": "ſ̀ȷɔ ı],ͷ̗ɔʞ v ı],ᴜ ʃɔ j͑ʃᴜꞇ • ſɟɔ j͐ʃɹ",
	"pudalS2kantaAsfaXabeCel2": "ı],ɔ ſɭᴜȝ ʌ ı],ᴜ ʃɔ j͐ʃ ʌ ꞁȷ̀ɜ ʃэ ᶅſw ſɭɹ ʌ ſ̀ȷɔ ı],ͷ̗ɔʞ ⟅",
	"pudalF2ma": "ſȷɹ ŋᷠᴜ",
	"pudalS2kantaF2ma": "ſɭɜ ı],ɹȝ ʌ ſᶘᴜ ſ̀ȷɔ ʌ ſןэ ſᶘw ⟅ ꞁȷ̀ɹ ŋᷠᴜ j͑ʃɔ ⟅",
	"pudalF2mafe1afai": "ſȷɹ ŋᷠᴜ ſȷɔ ſᶘᴜʞ ꞁȷ̀ᴜꞇ",
	"pudalS2kantaF2mafe1afai": "ɭʃɹ ʃᴜ j͑ʃᴜꞇ j͐ʃ ʌ ſןᴜ ֭ſɭᴜƽ ꞁȷ̀ᴜꞇ ʌ ı],ɔ ſɭᴜȝ ʌ ſȷɔ ſᶘᴜʞ ʌ ſȷɹ ŋᷠᴜ ⟅",
	"pudalF2manl'asai": "ſȷɹ ŋᷠᴜ ȏoͩſ̀ȷᴜ j͑ʃᴜꞇ",
	"pudalS2kantaF2manl'asai": "ɭʃɹ ʃᴜ j͑ʃᴜꞇ j͐ʃ ʌ ı],ɔ ſɭᴜȝ ʌ ȏoͩſ̀ȷᴜ ʌ ſȷɹ ŋᷠᴜ ⟅",
	"pudalF2mac6xai": "ſȷɹ ŋᷠᴜ ſɟэᶗ‹ ꞁȷ̀ᴜꞇ",
	"pudalS2kantaF2mac6xai": "ɭl̀э ɭʃэ ſɭɔȝ ʌ j͑ʃп́ɔ ʃэ j͑ʃɔ ſȷɔ ʌ ſȷɹ ŋᷠᴜ ⟅",
	"pudalFe1af": "ſȷɔ ſᶘᴜʞ",
	"pudalS2kantaFe1af": "ı],ɔ ſɭᴜȝ ʌ ſȷɔ ſᶘᴜʞ ꞁȷ̀ᴜͷ̗ ʌ ֭ſɭɜ ŋᷠᴜ ʌ ı],ᴜ ſ̀ȷɔ ⟅",
	"pudalC6x": "ſɟэᶗ‹",
	"pudalS2kantaC6x": "ſɭᴜ ſ̀ȷɔ ʌ j͐ʃэ j͑ʃɔ ı],ᴜ ſ̀ȷɔ ⟅",
	"pudalCetkuo": "ſᶘɔ ɭʃƽɹ",
	"pudalS2kantaCetkuo": "ſȷɹʞ ʌ ı],ᴜ ſ̀ȷɔ ⟅",
	"pudalCakeo": "ſᶘᴜ ſɭɔ",
	"pudalS2kantaCakeo": "ı],ɔ ſɭᴜȝ ꞁȷ̀ᴜͷ̗ ʌ ſ̀ȷᴜ ſןɹ j͑ʃᴜꞇ ʌ }ʃᴜ ɽ͑ʃ'ɹ j͑ʃᴜ ʌ ı],ᴜ ſ̀ȷɔ ⟅",
	"pudalFkohne": "ſȷƽɜ ֭ſɭc̗ɔ",
	"pudalS2kantaFkohne": "֭ſɭɜ ŋᷠᴜ ʌ ı],ᴜ ſ̀ȷɔ ʌ ꞁȷ̀ɹ ſɭ,ᴜ ſɟɔ ʌ j͑ʃп́ɔ ֭ſɭwƽ ⟅",
	"pudalFkopse": "ſȷƽɜ ſןɔ˞ɔ",
	"pudalS2kantaFkopse": "ᶅſw ſɭɹ j͐ʃ ʌ ֭ſɭɜ ŋᷠᴜ ʌ ı],ᴜ ſ̀ȷɔ ʌ ꞁȷ̀ɹ ſɭ,ᴜ ſɟɔ ʌ j͑ʃп́ɔ ֭ſɭwƽ ⟅",
	"cax2lHasoqte": "j͑ʃɜȝ ɭʃɔ",
	"cax2lHararo": "ſᶘᴜȝ",
	"tsaqQaroxema": "ſᶘᴜȝ",
	"c2na1aq": "ſɟɹ }ʃᴜ ſᶘᴜȝ",
	"saf": "j͑ʃᴜʞ",
	"cax2lS2qena": "j͑ʃɜȝ",
	"cax2lTahalaqaz": "ɭʃᴜ̩ᴜ j͐ʃȝᴜ",
	"tahalaqazTabe": "ɭʃᴜ ʃɔ",
	"tahalaqazKula": "ſɭw j͐ʃᴜ",
	"tahalaqazKulaTabe": "ſɭw j͐ʃᴜ ʌ ɭʃᴜ ʃɔ",
	"tahalaqazN2ta": "}ʃɹ ɭʃᴜ",
	"sozaQaroxema": "ſןэ j͑ʃᴜ̭ᴜ ɭʃɔ",
	"sozaHunaqKp6te": "ſɭɘэ ɭʃɔ",
	"sozaHunaqTaj2": "ɭʃᴜ ɭl̀ɹ",
	"nasceteQaroxema": "}ʃᴜ j͑ʃᴜ̭ɔ ɭʃɔ",
	"nasceteUjoTaj2": "ɭʃᴜ ɭl̀ɹ",
	"pat6Qaroxema": "ſןᴜ ɭʃэ ɭʃɔ",
	"pat6HunaqTaj2": "ɭʃᴜ ɭl̀ɹ",
	"pat6HunaqKuhalai": "ſɭw ֭ſɭᴜͷ̗ ꞁȷ̀ᴜꞇ",
	"t2banuSefiQaroxema": "ɭʃɹ ʃᴜ }ʃw",
	"t2banuSefiK6h6": "ʃэȝ ꞁȷ̀ᴜꞇ",
	"weh2Qaroxema": "ᶅſɔ ֭ſɭɹ",
	"weh2Kof": "j͑ʃw ſɭʞɹȝ ꞁȷ̀ᴜꞇ ʌ ᶅſɔ ֭ſɭɹ",
	"weh2KofQaroxema": "j͑ʃw ſɭʞɹȝ ꞁȷ̀ᴜꞇ ʌ j͑ʃп́ɔ ᶅſɔ ֭ſɭɹ",
	"weh2KofSoza": "ſןэ j͑ʃᴜ̭ᴜ ɭʃɔ",
	"weh2KofTox": "j͑ʃᴜƽ ſןэ j͑ʃᴜ̭ᴜ j͑ʃᴜꞇ",
	"weh2KofC2h2": "ſɟɔȝ",
	"weh2KofNascete": "}ʃᴜ j͑ʃᴜ̭ɔ ɭʃɔ",
	"weh2KofPat6": "ſןᴜ ɭʃэ ɭʃɔ",
	"weh2KofHar": "ſᶘᴜȝ",
	"weh2KofTeru": "ſ͔ɭɹ ɭl̀э ʌ j͑ʃп́ɔ ɭʃɹ ʃᴜ }ʃw",
	"weh2KofMaltik": "ᶅſɔ ֭ſɭɹ ʌ ɭʃɹ ʃᴜ }ʃw",
	"swikez": "j͑ʃп́ꞇ ſɭɔƴ",
	"muzikSwikez0": "ſןw ſןᴜɔ˞ ɭʃꞇʞ ʌ ᶅſɔ ɽ͑ʃ'ɔ",
	"muzikSwikez1": "ſןᴜ ʃɜƽ ʌ ſ͔ɭɹ ʃɹ",
	"muzikSwikez2": "ꞁȷ̀ɔ ʌ ſɭэ j͐ʃᴜ j͑ʃƨꞇʞ ʌ ſɭᴜͷ̗",
	"muzikSwikez3": "֭ſɭᴜ ſ͕ɭw ʌ j͐ʃɜ ɭʃᴜ ｡ ɭʃɜ ı],ɔƽ",
	"muzikSwikez4": "ɭl̀э ſɭᴜ ı],ƨɔ ʌ j͑ʃп́ɔ j͑ʃɹ ɭl̀ᴜ",
	"muzikSwikez5": "ɭl̀э ſɭэ ſᶘɹ ʌ j͑ʃп́ɔ j͑ʃɹ ɭl̀ᴜ",
	"muzikSwikez6": "j͑ʃɜ j͑ʃƨɹ ʌ ſɭᴜ ɭl̀ɹ ɭʃɔ",
	"muzikSwikez7": "ſɭɘᴜ ֭ſɭᴜ",
	"ariaPukobestafCatsiina": "ſןw ſɭɜ ʃɔ j͑ʃƨꞇʞ",
	"ariaPukobestafKama": "ſןw ſɭɜ ʃɔ j͑ʃƨꞇʞ ʌ j͑ʃп́ɔ j͑ʃ'ɔ ŋᷠɹ",
	"ariaVet6limaCatsiina": "ſ͕ɭɹ ſᶘɜ",
	"vet6limaMaha": "ŋᷠᴜ ֭ſɭᴜ",
	"vet6limaHata": "֭ſɭᴜ ɭʃᴜ",
	"vet6limaKatak": "ſɭᴜ ɭʃᴜƽ",
	"vet6lima1afa": "ſᶘᴜ ſȷᴜ",
	"g2zKsaka": "ſ͔ɭɹƴ",
	"webglNeSubtenata": "ſ͕ȷɜ ſɭɹ ɽ͑ʃ'ɔ ʌ ꞁȷ̀ɔ ʌ WebGL ʌ ſɭᴜͷ̗ ⟅",
	"webglDetalo": "ɭʃɔ ſ͕ɭᴜƴ ʌ ꞁȷ̀ɔ ʌ WebGL ʌ ſɭᴜͷ̗ ⟅ j͑ʃɹ j͐ʃɹ ŋᷠɔ ʌ ſɟᴜ ֭ſɭᴜ ſȷᴜ v ſɭɹ ſןɹ ⟅",
	"webglReprovi": "ɭʃɜ ŋᷠэ",
	"ariaEniriNala": "ſɭw ſ̀ȷᴜ j͐ʃ ʌ ſ͔ɭɔ j͐ʃɔɔ˞ ʌ }ʃᴜ j͐ʃᴜ ⟅",
	"saxeiNala": "ſᶘɔ ſɭɔ ʌ ſɭʞɹ ʌ ſɭᴜͷ̗ ʌ ſ͕ɭɹȝ ʌ }ʃᴜ j͐ʃᴜ",
	"nalaKsaka": "}ʃᴜ j͐ʃᴜ",
	"nalaCafas": "ɽ͑ʃ'w j͑ʃ'ᴜ",
	"catsiinaKf2Nala": "ſɭʞɹ",
	"nalaLimigita": "j͑ʃ'ᴜ ſɭɜ ſɭᴜ j͐ʃᴜ ʌ }ʃᴜ j͐ʃᴜ",
	"planedoGlobo": "ʃэȝ ꞁȷ̀ᴜꞇ ʌ ʃᴜ j͐ʃɹ",
	"planedoPlata": "ſɭᴜ }ʃᴜȝ ꞁȷ̀ᴜꞇ ʌ ʃᴜ j͐ʃɹ",
	"nalaSavitaCatsara": "j͐ʃэ j͑ʃ'ɔ ſ̀ȷᴜȝ ꞁȷ̀ᴜꞇ ʌ }ʃᴜ j͐ʃᴜ",
	"nalaQun2": "ſ͕ɭw }ʃɹ ʌ }ʃᴜ j͐ʃᴜ",
	"ariaNalaRestauri": "ſɭᴜ j͐ʃᴜ",
	"ariaNalaH2li": "֭ſɭɹͷ̗",
	"ariaNalaDuobligi": "ſןw ſɟw ɭʃᴜ",
	"catsiinaVetlaqiEliri": "j͑ʃ'ɔ ſ̀ȷᴜȝ ʌ ſɭᴜ j͑ʃᴜ ʌ j͑ʃwc̗ ɭʃᴜ ʌ }ʃᴜ j͐ʃᴜ ⟅",
	"hate2Grafika": "֭ſɭᴜ ʃᴜ ſɭɹ ſןɹ",
	"hate2Sapse1i": "ſɟᴜ ɭʃw ſɭˬɔƽ ʌ ſɭᴜ j͐ʃᴜ }ʃꞇ",
	"grafikaAuto": "ɭʃᴜ j͑ʃɹ",
	"grafikaLow": "}ʃɔ ſɭɘᴜⰱ",
	"grafikaMedium": "j͑ʃɜ j͑ʃƨɹ",
	"grafikaHigh": "ſɭɘᴜⰱ",
	"sapse1i30": "ꞙɭıɩ j͑ʃᴜꞇ ʌ }ʃɔ ı],ᴜ ſ͕ɭɔ ֭ſɭɔ",
	"sapse1i60": "ꞙɭцэ j͑ʃᴜꞇ ʌ }ʃɔ ı],ᴜ ſ͕ɭɔ ֭ſɭɔ",
	"sapse1iMax": "ſɭc̭ᴜ ſɭc̗w",
	"catsiinaKev2fe": "j͑ʃ'ɔ ſ͕ɭᴜ ſןᴜ ֭ſɭᴜƽ ꞁȷ̀ᴜ }ʃꞇ ʌ j͑ʃͷ̗ɔ ſᶘᴜ",
	"hate2Haku1o": "ſɭw ſᶘɜ",
	"catsiinaSono": "ʃɜ j͐ʃɔ",
	"catsiinaFamaf": "ſȷᴜ ŋᷠᴜʞ",
	"ariaGaweCatsiina": "ſ͔ɭᴜ ᶅſɔ",
	"hate2Gawe": "ſ͔ɭᴜ ᶅſɔ"
};
// kanta/gawe/baskakefani/eo.ts
var eo_exports = /* @__PURE__ */ __exportAll({ EO: () => EO });
var EO;
var init_eo = __esmMin((() => {
	EO = {
		"hate2Aranis": "Araniso",
		"hate2Kaxte": "Kajteo",
		"ksakat2xaKaxte": "Ĥusa Lotao, Lamuza Kajteo",
		"ku3a": "Eniri",
		"catsiinaKata": "PROMENI",
		"catsiinaH2se": "ORBITI",
		"catsiinaHasoqte": "VESTARO",
		"catsiinaHelpo": "Helpo",
		"hate2Sxargxo": "Mondo",
		"b6tem2Subskribo": "Ŝargado.",
		"b6tem2Satalo": "Konstruado de satalaĵoj.",
		"b6tem2Maha": "Nebulo fluas tra la valo.",
		"cac2w2qNordo": "N",
		"kamaH2se": "Orbito",
		"catlaqB6teq": "Treni",
		"kamaKata": "Promeni",
		"catlaqHata": "WASD",
		"kamaSahax": "Kuri",
		"catlaqSahax": "Shift",
		"kamaPuha": "Salti",
		"catlaqKp6Qun2sai": "Spaco",
		"kamaKu3a": "Eniri konstruaĵon",
		"catlaqKu3a": "E",
		"kamaBal2": "Mapo",
		"catlaqBal2": "M",
		"kamaSunta": "Eliri",
		"catlaqSunta": "Esc",
		"kamaQaqun2": "Legi notojn",
		"catlaqPete": "Alklaki",
		"kamaKaj2": "Direkti",
		"zeGeq": "Gusti",
		"zeFsata": "Kuŝi",
		"zeSabok": "Leviĝi",
		"hate2Bal2": "Mapo",
		"qoxaC2q": "Cirklo",
		"qoxaT6hk2": "Diamanto",
		"qoxaQotawa": "Kvadrato",
		"hate2Hak6h6": "Vojoj",
		"ksakat2xaHelpo": "Urbaj notoj",
		"caxlefkakaiP2d2": "Iu aliĝis.",
		"caxlefkakaiSunta": "Iu foriris.",
		"m7xPik0": "Pusŝlefo-bero",
		"m7xFok0Lac2": "Pano el likeno kun anasa baozi.",
		"m7xFok1Lac2": "Tsahal-vinagro kaj glacifiŝo.",
		"m7xFok2Lac2": "Tsahal-vinagro, mara araneo, glacifiŝo kaj ŝlefo.",
		"m7xTla0Lac2": "Vinagro, lakto, mento kaj ŝaŭmakvo.",
		"m7xTla1Lac2": "Vinagro, kapsiko, juzuo, mento kaj ŝaŭmakvo.",
		"m7xTla2Lac2": "Vinagro, betula suko, mento kaj bergamota teo.",
		"m7xPik0Lac2": "Malvarmeta, akva krispo kun sukereta postgusto.",
		"vepaqS2kantaKap2": "Domo.",
		"vepaqS2kantaGeqqa": "Restoracio.",
		"vepaqS2kantaKasafeo": "Kunvenejo.",
		"vepaqS2kantaStacioxipo": "Stacio.",
		"vepaqS2kantaTuro": "Nubskrapulo.",
		"vepaqS2kantaSanktejo": "Centro.",
		"thalaTanek": "Tavoloj",
		"thalaT6hk2": "Diamanto",
		"thalaK2x2": "Jes",
		"thalaCeh2": "Ne",
		"thalaVepaqHunaq": "Tipo",
		"thalaRaqa": "Pozicio",
		"hate2Inqoxa": "Arazopuo",
		"ariaInqoxaCatsiina": "Informoj",
		"ariaPukxeiCatsiina": "Fermi",
		"cax2lPaq": "Konstruaĵoj",
		"m7x": "Manĝaĵoj",
		"cax2lHapudal": "Specioj",
		"cax2lHaskek2": "Objektoj",
		"hateT6lima": "Tero",
		"hateIikzehziisla": "Ukreĥĝusla",
		"hateSkek2": "Objekto",
		"skek2Kaj2": "Satala-kanuo",
		"skek2S2kantaKaj2": "Verda kanuo kun flavaj strioj.",
		"skek2Kaj2Kozunu": "Betula boato",
		"skek2S2kantaKaj2Kozunu": "Betula boato kun pagajo.",
		"skek2Kofa": "Tablo",
		"skek2S2kantaKofa": "Ligna tablo kun seĝoj.",
		"hatePaga": "Besto",
		"pudalLiixkupukai": "Beroo",
		"pudalS2kantaLiixkupukai": "Longforma kombomeduzo kun ok kombovicoj.",
		"pudalLiixcaxlefai": "Liixcaxlefaio",
		"pudalS2kantaLiixcaxlefai": "Ronda kombomeduzo kun kvar buŝaj loboj.",
		"pudalPleŭrobrakia": "Pleŭrobrakio",
		"pudalS2kantaPleŭrobrakia": "Malgranda ronda kombomeduzo kun du longaj palpoj.",
		"pudalTq2wa": "Glacifiso",
		"pudalS2kantaTq2wa": "Preskaŭ travidebla fiŝo sen hemoglobino.",
		"pudalTolxu": "Marlaraksxo",
		"pudalS2kantaTolxu": "Artropodo kun ok tre longaj kruroj.",
		"pudalNeĝotemek": "Neĝopetrelo",
		"pudalS2kantaNeĝotemek": "Pura blanka marbirdo glitanta super la lago kaj la rivero.",
		"pudalJosce": "Joŝĉe",
		"pudalS2kantaJosce": "Ses-krura arbora besto kun tavolita konko sur la dorso kaj kvar vizaĝaj tentakloj.",
		"pudalTp2kaKuntoqu": "Tpiika kuntoqu",
		"pudalS2kantaTp2kaKuntoqu": "Svelta salakva naĝanto kun du-pinta muzelo kaj forkita vosto.",
		"pudalTp2kaF2m2su": "Tpiika f2m2su",
		"pudalS2kantaTp2kaF2m2su": "Salakva naĝanto kun larĝaj paraj naĝiloj kaj plata vosto.",
		"pudalTp2kaSozasu": "Tpiika sozasu",
		"pudalS2kantaTp2kaSozasu": "Dike ventra salakva naĝanto kun altaj naĝiloj.",
		"pudalTp2kaTintaj2su": "Tpiika tintaj2su",
		"pudalS2kantaTp2kaTintaj2su": "Raĝosimila salakva besto kun plata diskoforma korpo kaj longa vosto.",
		"pudalTp2kaM2m2": "Tpiika m2m2",
		"pudalS2kantaTp2kaM2m2": "Malgrandega iomete travidebla salakva naĝanto, simila al salpo aŭ lancetulo.",
		"pudalTp2kaVehposu": "Tpiika vehposu",
		"pudalS2kantaTp2kaVehposu": "Longa vermosimila salakva rampa besto.",
		"pudalPhane": "Fane",
		"pudalS2kantaPhane": "Granda vazforma besto kun centra truo sur la marfundo.",
		"pudalPha3e": "Fa3e",
		"pudalS2kantaPha3e": "Malgranda kvar-braka besto kun dek ses violaj tentakloj.",
		"hateXa3e": "Planto",
		"pudalBetulo": "Betulo",
		"pudalS2kantaBetulo": "Arbo kun blanka ligno.",
		"pudalLariko": "Alpa lariko",
		"pudalS2kantaLariko": "La alpa lariko ( Larix lyallii ), malgranda alpina konifero, kiu perdas siajn pinglojn aŭtune kaj orflaviĝas.",
		"pudalTlexlefhxakai": "Ĥŝakŝlefo",
		"pudalS2kantaTlexlefhxakai": "Purpura laktukarbo kun kurbaj folioj. Uzata por fari vinagron.",
		"pudalTlexlefp2sai": "Pusŝlefo",
		"pudalS2kantaTlexlefp2sai": "Fern-granda purpura laktukplanto kun travideblaj manĝeblaj beroj.",
		"pudalXabe": "Filiko",
		"pudalS2kantaXabe": "Verda planto sur la arbara grundo.",
		"pudalAsfaXabeBuk2": "Ŝafiŝlefo • Malalta",
		"pudalS2kantaAsfaXabeBuk2": "Malalta purpura filiko kun arkaj frondoj super la grundo.",
		"pudalAsfaXabeWuk2": "Ŝafiŝlefo • Alta",
		"pudalS2kantaAsfaXabeWuk2": "Alta purpura filiko kun starantaj frondoj.",
		"pudalAsfaXabeCel2": "Ŝafiŝlefo • Arbo",
		"pudalS2kantaAsfaXabeCel2": "Alta purpura filiko, kiu kreskas kiel granda arbo.",
		"pudalF2ma": "Likeno",
		"pudalS2kantaF2ma": "Algoj kaj fungo. Umaseo.",
		"pudalF2mafe1afai": "Fumafecafeŭ",
		"pudalS2kantaF2mafe1afai": "Likeno kun starantaj branĉaj trunketoj.",
		"pudalF2manl'asai": "Fumanklaseŭ",
		"pudalS2kantaF2manl'asai": "Likeno kun plataj foliecaj loboj.",
		"pudalF2mac6xai": "Fumaĉaŭŝeŭ",
		"pudalS2kantaF2mac6xai": "Likeno kiu krustiĝas sur roko kaj arboŝelo.",
		"pudalFe1af": "Herbo",
		"pudalS2kantaFe1af": "Herbo simila al ciankolora planto.",
		"pudalC6x": "Musko",
		"pudalS2kantaC6x": "Monteto, kiu fakte estas planto.",
		"pudalCetkuo": "Cetkuo",
		"pudalS2kantaCetkuo": "Lanuga equiseto praelta.",
		"pudalCakeo": "Cakeo",
		"pudalS2kantaCakeo": "Equisetum telmateia kiel osta vosto.",
		"pudalFkohne": "Fkone",
		"pudalS2kantaFkohne": "Alta griza marfunda planto kun tri flosantaj turkisaj tigoj kaj violaj guŝoj.",
		"pudalFkopse": "Fkopse",
		"pudalS2kantaFkopse": "Alta griza marfunda planto kun radiko kaj turkisaj folioj.",
		"cax2lHasoqte": "Vestoj",
		"cax2lHararo": "Hararo",
		"tsaqQaroxema": "Haroj",
		"c2na1aq": "Mallonga",
		"saf": "Longa",
		"cax2lS2qena": "Korpo",
		"cax2lTahalaqaz": "Movoj",
		"tahalaqazTabe": "Ripozi",
		"tahalaqazKula": "Naĝi",
		"tahalaqazKulaTabe": "Naĝi ripoze",
		"tahalaqazN2ta": "Flugi",
		"sozaQaroxema": "Palto",
		"sozaHunaqKp6te": "Emblemo",
		"sozaHunaqTaj2": "Klasika",
		"nasceteQaroxema": "Pantalono",
		"nasceteUjoTaj2": "Klasika",
		"pat6Qaroxema": "Ŝuoj",
		"pat6HunaqTaj2": "Klasika",
		"pat6HunaqKuhalai": "Orita",
		"t2banuSefiQaroxema": "Okuloj",
		"t2banuSefiK6h6": "Ronda",
		"weh2Qaroxema": "Koloro",
		"weh2Kof": "Propra koloro",
		"weh2KofQaroxema": "Propraj koloroj",
		"weh2KofSoza": "Palto",
		"weh2KofTox": "Bordero",
		"weh2KofC2h2": "Haŭto",
		"weh2KofNascete": "Pantalono",
		"weh2KofPat6": "Ŝuoj",
		"weh2KofHar": "Haroj",
		"weh2KofTeru": "Okulblanko",
		"weh2KofMaltik": "Iriso",
		"swikez": "Muziko",
		"ariaPukobestafCatsiina": "Krepusko",
		"ariaPukobestafKama": "Krepuska nivelo",
		"ariaVet6limaCatsiina": "Vetero",
		"vet6limaMaha": "Nebula",
		"vet6limaHata": "Pluva",
		"vet6limaKatak": "Hajla",
		"vet6lima1afa": "Neĝa",
		"g2zKsaka": "Auroro",
		"webglNeSubtenata": "Via retumilo ne subtenas WebGL. Ĝisdatigu vian retumilon por sperti la plenan sperton.",
		"webglDetalo": "Kajteo postulas WebGL por funkcii. Ĝisdatigu vian retumilon aŭ kontrolu viajn GPU-agordojn.",
		"webglReprovi": "Reprovi",
		"ariaEniriNala": "Eniri la mondon.",
		"saxeiNala": "Krei aŭ ŝargi mondon",
		"nalaKsaka": "Mondoj",
		"nalaCafas": "Semo",
		"catsiinaKf2Nala": "Krei",
		"nalaLimigita": "Limiĝi la mondon al la nuna formo",
		"planedoGlobo": "Globo",
		"planedoPlata": "Mapo Equal Earth",
		"nalaSavitaCatsara": "Konservitaj mondoj",
		"nalaQun2": "Ankoraŭ neniuj konservitaj mondoj",
		"ariaNalaRestauri": "Daŭrigi",
		"ariaNalaH2li": "Forigi",
		"ariaNalaDuobligi": "Duobligi",
		"catsiinaVetlaqiEliri": "Konservi kaj eliri el la mondo.",
		"hate2Grafika": "Grafiko",
		"hate2Sapse1i": "Bildrapido",
		"grafikaAuto": "Aŭtomata",
		"grafikaLow": "Malalta",
		"grafikaMedium": "Meza",
		"grafikaHigh": "Alta",
		"sapse1i30": "0o16 kadroj / He",
		"sapse1i60": "0o34 kadroj / He",
		"sapse1iMax": "Maksimuma",
		"catsiinaKev2fe": "Rendimenta testo",
		"hate2Haku1o": "Agordoj",
		"catsiinaSono": "Sono",
		"catsiinaFamaf": "Fona bruo",
		"ariaGaweCatsiina": "Lingvo",
		"hate2Gawe": "Lingvo"
	};
}));
// kanta/gawe/baskakefani/en.ts
var en_exports = /* @__PURE__ */ __exportAll({ EN: () => EN });
var EN;
var init_en = __esmMin((() => {
	EN = {
		"hate2Aranis": "Aranis",
		"hate2Kaxte": "Kajiite",
		"ksakat2xaKaxte": "Khiss Lhota, Lhammithai Kayitteh",
		"ku3a": "Enter",
		"catsiinaKata": "Walk",
		"catsiinaH2se": "Orbit",
		"catsiinaHasoqte": "Wardrobe",
		"catsiinaHelpo": "Help",
		"hate2Sxargxo": "World",
		"b6tem2Subskribo": "Loading.",
		"b6tem2Satalo": "Constructing satals.",
		"b6tem2Maha": "Mist flows through the valley.",
		"cac2w2qNordo": "N",
		"kamaH2se": "Orbit",
		"catlaqB6teq": "Drag",
		"kamaKata": "Walk",
		"catlaqHata": "WASD",
		"kamaSahax": "Run",
		"catlaqSahax": "Shift",
		"kamaPuha": "Jump",
		"catlaqKp6Qun2sai": "Space",
		"kamaKu3a": "Enter building",
		"catlaqKu3a": "E",
		"kamaBal2": "Map",
		"catlaqBal2": "M",
		"kamaEliri": "Back",
		"kamaSunta": "Exit",
		"catlaqSunta": "Esc",
		"kamaQaqun2": "Read notes",
		"catlaqPete": "Click",
		"kamaKaj2": "Steer",
		"zeGeq": "Eat",
		"zeFsata": "Lie down",
		"zeSabok": "Get up",
		"hate2Bal2": "Map",
		"qoxaC2q": "Circle",
		"qoxaT6hk2": "Diamond",
		"qoxaQotawa": "Square",
		"hate2Hak6h6": "Paths",
		"ksakat2xaHelpo": "City notes",
		"caxlefkakaiP2d2": "Someone joined.",
		"caxlefkakaiSunta": "Someone left.",
		"m7xPik0": "Shlef Piisu berry",
		"m7xFok0Lac2": "Lichen bread with duck baozi.",
		"m7xFok1Lac2": "Tsahal vinegar and icefish.",
		"m7xFok2Lac2": "Tsahal vinegar, sea spider, icefish, and shlef.",
		"m7xTla0Lac2": "Vinegar, milk, mint, and sparkling water.",
		"m7xTla1Lac2": "Vinegar, chili, yuzu, mint, and sparkling water.",
		"m7xTla2Lac2": "Vinegar, birch sap, mint, and bergamot tea.",
		"m7xPik0Lac2": "A cool, watery pop with a faint sweet aftertaste.",
		"vepaqS2kantaKap2": "House.",
		"vepaqS2kantaGeqqa": "Restaurant.",
		"vepaqS2kantaKasafeo": "Meeting room.",
		"vepaqS2kantaStacioxipo": "Station.",
		"vepaqS2kantaTuro": "Skyscraper.",
		"vepaqS2kantaSanktejo": "Center building.",
		"thalaTanek": "Layers",
		"thalaT6hk2": "Diamond",
		"thalaK2x2": "Yes",
		"thalaCeh2": "No",
		"thalaVepaqHunaq": "Type",
		"thalaRaqa": "Position",
		"hate2Inqoxa": "Aravopii",
		"ariaInqoxaCatsiina": "Information",
		"ariaPukxeiCatsiina": "Close",
		"cax2lPaq": "Buildings",
		"m7x": "Food",
		"cax2lHapudal": "Species",
		"cax2lHaskek2": "Objects",
		"hateT6lima": "Earth",
		"hateIikzehziisla": "Iikrhehrhiisla",
		"hateSkek2": "Object",
		"skek2Kaj2": "Satala canoe",
		"skek2S2kantaKaj2": "A green canoe with yellow stripes.",
		"skek2Kaj2Kozunu": "Birch boat",
		"skek2S2kantaKaj2Kozunu": "A birch boat with a paddle.",
		"skek2Kofa": "Table",
		"skek2S2kantaKofa": "A wooden table with chairs.",
		"hatePaga": "Animal",
		"pudalLiixkupukai": "Liixkupukai",
		"pudalS2kantaLiixkupukai": "An elongate comb jelly with eight comb rows.",
		"pudalLiixcaxlefai": "Liixcaxlefai",
		"pudalS2kantaLiixcaxlefai": "A round comb jelly with four oral lobes.",
		"pudalPleŭrobrakia": "Pleurobrachia",
		"pudalS2kantaPleŭrobrakia": "A small round comb jelly with two long palps.",
		"pudalTq2wa": "Icefish",
		"pudalS2kantaTq2wa": "A nearly transparent fish without hemoglobin.",
		"pudalTolxu": "Sea spider",
		"pudalS2kantaTolxu": "An arthopod with eight very long legs.",
		"pudalNeĝotemek": "Snow petrel",
		"pudalS2kantaNeĝotemek": "A pure white seabird gliding over the lake and the river.",
		"pudalJosce": "Josce",
		"pudalS2kantaJosce": "A six-legged arboreal animal with a layered shell on its back and four face tentacles.",
		"pudalTp2kaKuntoqu": "Tpiika kuntoqu",
		"pudalS2kantaTp2kaKuntoqu": "A slender saltwater swimmer with a two-pronged snout and a forked tail.",
		"pudalTp2kaF2m2su": "Tpiika f2m2su",
		"pudalS2kantaTp2kaF2m2su": "A saltwater swimmer with broad paired fins and a level fluke.",
		"pudalTp2kaSozasu": "Tpiika sozasu",
		"pudalS2kantaTp2kaSozasu": "A deep-bellied saltwater swimmer with tall fins.",
		"pudalTp2kaTintaj2su": "Tpiika tintaj2su",
		"pudalS2kantaTp2kaTintaj2su": "A ray-like saltwater creature with a flat disc-shaped body and a long tail.",
		"pudalTp2kaM2m2": "Tpiika m2m2",
		"pudalS2kantaTp2kaM2m2": "A tiny, somewhat transparent saltwater swimmer, similar to a salp or a lancelet.",
		"pudalTp2kaVehposu": "Tpiika vehposu",
		"pudalS2kantaTp2kaVehposu": "A long, worm-like saltwater crawler.",
		"pudalPhane": "Phane",
		"pudalS2kantaPhane": "A large vase-shaped animal with a central hole on the ocean floor.",
		"pudalPha3e": "Pha3e",
		"pudalS2kantaPha3e": "A small four-armed animal with sixteen violet tentacles.",
		"hateXa3e": "Plant",
		"pudalBetulo": "Birch",
		"pudalS2kantaBetulo": "A tree with white wood.",
		"pudalLariko": "Alpine larch",
		"pudalS2kantaLariko": "The alpine larch ( Larix lyallii ), a small montane conifer that drops its needles and turns gold in autumn.",
		"pudalTlexlefhxakai": "Shlef Hshaku",
		"pudalS2kantaTlexlefhxakai": "A purple lettuce tree with curled leaves. Used to make vinegar.",
		"pudalTlexlefp2sai": "Shlef Piisu",
		"pudalS2kantaTlexlefp2sai": "A fern-sized purple lettuce plant with transparent edible berries.",
		"pudalXabe": "Fern",
		"pudalS2kantaXabe": "A green plant on the forest floor.",
		"pudalAsfaXabeBuk2": "Shlef Shawhisu • Short",
		"pudalS2kantaAsfaXabeBuk2": "A short purple fern with fronds that arch out from the ground.",
		"pudalAsfaXabeWuk2": "Shlef Shawhisu • Tall",
		"pudalS2kantaAsfaXabeWuk2": "A tall purple fern with upright fronds.",
		"pudalAsfaXabeCel2": "Shlef Shawhisu • Tree",
		"pudalS2kantaAsfaXabeCel2": "A tall purple fern that grows into a large tree.",
		"pudalF2ma": "Lichen",
		"pudalS2kantaF2ma": "Algae and fungus. Iimase.",
		"pudalF2mafe1afai": "Fruticose lichen",
		"pudalS2kantaF2mafe1afai": "A lichen with upright branching stalks.",
		"pudalF2manl'asai": "Foliose lichen",
		"pudalS2kantaF2manl'asai": "A lichen with flat leaf-like lobes.",
		"pudalF2mac6xai": "Crustose lichen",
		"pudalS2kantaF2mac6xai": "A lichen that crusts onto rock and bark.",
		"pudalFe1af": "Grass",
		"pudalS2kantaFe1af": "Grass like a cyan plant.",
		"pudalC6x": "Moss",
		"pudalS2kantaC6x": "A mound that is actually a plant.",
		"pudalCetkuo": "Tsetkih",
		"pudalS2kantaCetkuo": "Fluffy equisetum praeltum.",
		"pudalCakeo": "Tsakeh",
		"pudalS2kantaCakeo": "Equisetum telmateia like a boney tail.",
		"pudalFkohne": "Fkohne",
		"pudalS2kantaFkohne": "A tall grey seafloor plant with three floating teal stems and violet pods.",
		"pudalFkopse": "Fkopse",
		"pudalS2kantaFkopse": "A tall grey seafloor plant with a root and teal leaves.",
		"cax2lHasoqte": "Clothing",
		"cax2lHararo": "Hair",
		"tsaqQaroxema": "Hair",
		"c2na1aq": "Short",
		"saf": "Long",
		"cax2lS2qena": "Body",
		"cax2lTahalaqaz": "Animations",
		"tahalaqazTabe": "Idle",
		"tahalaqazKula": "Swim",
		"tahalaqazKulaTabe": "Swim Idle",
		"tahalaqazN2ta": "Fly",
		"sozaQaroxema": "Coat",
		"sozaHunaqKp6te": "Emblem",
		"sozaHunaqTaj2": "Classic",
		"nasceteQaroxema": "Pants",
		"nasceteUjoTaj2": "Classic",
		"pat6Qaroxema": "Shoes",
		"pat6HunaqTaj2": "Classic",
		"pat6HunaqKuhalai": "Gilded",
		"t2banuSefiQaroxema": "Eyes",
		"t2banuSefiK6h6": "Round",
		"weh2Qaroxema": "Color",
		"weh2Kof": "Custom color",
		"weh2KofQaroxema": "Custom colors",
		"weh2KofSoza": "Coat",
		"weh2KofTox": "Trim",
		"weh2KofC2h2": "Skin",
		"weh2KofNascete": "Pants",
		"weh2KofPat6": "Shoes",
		"weh2KofHar": "Hair",
		"weh2KofTeru": "Eye white",
		"weh2KofMaltik": "Iris",
		"swikez": "Music",
		"ariaPukobestafCatsiina": "Dusk",
		"ariaPukobestafKama": "Dusk level",
		"ariaVet6limaCatsiina": "Weather",
		"vet6limaMaha": "Foggy",
		"vet6limaHata": "Rainy",
		"vet6limaKatak": "Hail",
		"vet6lima1afa": "Snowy",
		"g2zKsaka": "Aurora",
		"webglNeSubtenata": "Your browser does not support WebGL. Update your browser for the full experience.",
		"webglDetalo": "Kajiite requires WebGL to run. Please update your browser or check your GPU settings.",
		"webglReprovi": "Retry",
		"ariaEniriNala": "Enter the main world.",
		"saxeiNala": "Generate or load a world",
		"nalaKsaka": "Worlds",
		"nalaCafas": "Seed",
		"catsiinaKf2Nala": "Generate",
		"nalaLimigita": "Limit the world to the current shape",
		"planedoGlobo": "Globe",
		"planedoPlata": "Equal Earth map",
		"nalaSavitaCatsara": "Saved worlds",
		"nalaQun2": "No saved worlds yet",
		"ariaNalaRestauri": "Resume",
		"ariaNalaH2li": "Delete",
		"ariaNalaDuobligi": "Duplicate",
		"catsiinaVetlaqiEliri": "Save and exit world.",
		"hate2Grafika": "Graphics",
		"hate2Sapse1i": "Frame rate",
		"grafikaAuto": "Auto",
		"grafikaLow": "Low",
		"grafikaMedium": "Medium",
		"grafikaHigh": "High",
		"sapse1i30": "0o16 frames / He",
		"sapse1i60": "0o34 frames / He",
		"sapse1iMax": "Max",
		"catsiinaKev2fe": "Performance test",
		"hate2Haku1o": "Settings",
		"catsiinaSono": "Sound",
		"catsiinaFamaf": "Background noise",
		"ariaGaweCatsiina": "Language",
		"hate2Gawe": "Language"
	};
}));
// kanta/gawe/baskakefani/ja.ts
var ja_exports = /* @__PURE__ */ __exportAll({ JA: () => JA });
var JA;
var init_ja = __esmMin((() => {
	JA = {
		"hate2Aranis": "アラニス",
		"hate2Kaxte": "カユウテ",
		"ksakat2xaKaxte": "ロタ・ウホウス、ラムウスア・カシテ",
		"ku3a": "入る",
		"catsiinaKata": "歩く",
		"catsiinaH2se": "周回",
		"catsiinaHasoqte": "ワードローブ",
		"catsiinaHelpo": "ヘルプ",
		"hate2Sxargxo": "ワールド",
		"b6tem2Subskribo": "建設中。",
		"b6tem2Satalo": "サタルを建設中。",
		"b6tem2Maha": "霧が谷を流れる。",
		"cac2w2qNordo": "北",
		"kamaH2se": "周回",
		"catlaqB6teq": "ドラッグ",
		"kamaKata": "歩く",
		"catlaqHata": "WASD",
		"kamaSahax": "走る",
		"catlaqSahax": "Shift",
		"kamaPuha": "ジャンプ",
		"catlaqKp6Qun2sai": "Space",
		"kamaKu3a": "建物に入る",
		"catlaqKu3a": "E",
		"kamaBal2": "地図",
		"catlaqBal2": "M",
		"kamaSunta": "出る",
		"catlaqSunta": "Esc",
		"kamaQaqun2": "尖塔のノートを読む",
		"catlaqPete": "クリック",
		"kamaKaj2": "操縦",
		"zeGeq": "味見",
		"zeFsata": "横になる",
		"zeSabok": "起きる",
		"hate2Bal2": "地図",
		"qoxaC2q": "円",
		"qoxaT6hk2": "ひし形",
		"qoxaQotawa": "四角形",
		"hate2Hak6h6": "道",
		"ksakat2xaHelpo": "街のノート",
		"caxlefkakaiP2d2": "誰かが加わりました。",
		"caxlefkakaiSunta": "誰かが去りました。",
		"m7xFok0": "フォクウマスア • シク",
		"m7xFok1": "フォクウマスア • ンアトウワ",
		"m7xFok2": "フォクウマスア • トラシア",
		"m7xTla0": "トラトウワ • トクウ",
		"m7xTla1": "トラトウワ • トウク",
		"m7xTla2": "トラトウワ • ラムウス",
		"m7xPik0": "ピクセトレシレフプウスア",
		"m7xFok0Lac2": "リケンパンの鴨入り包子。",
		"m7xFok1Lac2": "ツァハラ酢とアイスフィッシュ。",
		"m7xFok2Lac2": "ツァハラ酢、ウミグモ、アイスフィッシュ、シュレフ。",
		"m7xTla0Lac2": "酢、牛乳、ミント、炭酸水。",
		"m7xTla1Lac2": "酢、唐辛子、柚子、ミント、炭酸水。",
		"m7xTla2Lac2": "酢、白樺樹液、ミント、ベルガモット茶。",
		"m7xPik0Lac2": "ひんやりと水気のある食感で、ほのかに甘い。",
		"vepaqS2kantaKap2": "家。",
		"vepaqS2kantaGeqqa": "共同の食事処。",
		"vepaqS2kantaKasafeo": "会議室。",
		"vepaqS2kantaStacioxipo": "駅。",
		"vepaqS2kantaTuro": "超高層建築。",
		"vepaqS2kantaSanktejo": "中心。",
		"thalaTanek": "階層",
		"thalaT6hk2": "ダイヤ",
		"thalaK2x2": "有",
		"thalaCeh2": "無",
		"thalaVepaqHunaq": "種類",
		"thalaRaqa": "位置",
		"hate2Inqoxa": "情報",
		"ariaInqoxaCatsiina": "情報を開く",
		"ariaPukxeiCatsiina": "閉じる",
		"cax2lPaq": "建物",
		"m7x": "食べ物",
		"cax2lHapudal": "種族",
		"cax2lHaskek2": "オブジェクト",
		"hateT6lima": "地球",
		"hateIikzehziisla": "ウクシェホシウスラ",
		"hateSkek2": "オブジェクト",
		"skek2Kaj2": "サタラのカヌー",
		"skek2S2kantaKaj2": "黄色い縞模様がある緑のカヌー。",
		"skek2Kaj2Kozunu": "白樺の舟",
		"skek2S2kantaKaj2Kozunu": "パドルの付いた白樺の舟。",
		"skek2Kofa": "机",
		"skek2S2kantaKofa": "椅子付きの木の机。",
		"hatePaga": "動物",
		"pudalLiixkupukai": "ベロー",
		"pudalS2kantaLiixkupukai": "細長い有櫛動物。八列の櫛を持つ。",
		"pudalLiixcaxlefai": "ネミオプシス",
		"pudalS2kantaLiixcaxlefai": "四つの口葉を持つ丸い有櫛動物。",
		"pudalPleŭrobrakia": "プレウロブラキア",
		"pudalS2kantaPleŭrobrakia": "二本の長い触手を持つ小さな丸い有櫛動物。",
		"pudalTq2wa": "氷魚",
		"pudalS2kantaTq2wa": "ヘモグロビンを持たない、ほぼ透明な魚。",
		"pudalTolxu": "ウミグモ",
		"pudalS2kantaTolxu": "八本のとても長い脚を持つ節足動物。",
		"pudalNeĝotemek": "ユキドリ",
		"pudalS2kantaNeĝotemek": "湖と川の上を滑空する真っ白な海鳥。",
		"pudalJosce": "ヨシチェ",
		"pudalS2kantaJosce": "六本脚の樹上性の動物。背中に層状の殻、顔に四本の触手を持つ。",
		"pudalTp2kaKuntoqu": "ティピーカ・クントク",
		"pudalS2kantaTp2kaKuntoqu": "細長い体と二股の吻、二叉の尾を持つ塩水の遊泳動物。",
		"pudalTp2kaF2m2su": "ティピーカ・フムス",
		"pudalS2kantaTp2kaF2m2su": "幅広い一対のひれと平らな尾びれを持つ塩水の遊泳動物。",
		"pudalTp2kaSozasu": "ティピーカ・ソザス",
		"pudalS2kantaTp2kaSozasu": "深い腹と高いひれを持つ塩水の遊泳動物。",
		"pudalTp2kaTintaj2su": "ティピーカ・ティンタジュス",
		"pudalS2kantaTp2kaTintaj2su": "平らな円盤状の体と長い尾を持つ、エイのような塩水動物。",
		"pudalTp2kaM2m2": "ティピーカ・ムム",
		"pudalS2kantaTp2kaM2m2": "サルパやナメクジウオに似た、小さくやや透明な塩水の遊泳動物。",
		"pudalTp2kaVehposu": "ティピーカ・ヴェホポス",
		"pudalS2kantaTp2kaVehposu": "長い虫のような塩水の這う動物。",
		"pudalPhane": "ファネ",
		"pudalS2kantaPhane": "海底にすむ壺形の大きな動物。中央に穴がある。",
		"pudalPha3e": "ファトレ",
		"pudalS2kantaPha3e": "十六本の紫の触手と四本の腕を持つ小さな動物。",
		"hateXa3e": "植物",
		"pudalBetulo": "カバノキ",
		"pudalS2kantaBetulo": "白い木材を持つ木。",
		"pudalLariko": "アルプスカラマツ",
		"pudalS2kantaLariko": "秋に黄金色の針葉を持つ高山性の針葉樹。",
		"pudalTlexlefhxakai": "トレシレフホシャクア",
		"pudalS2kantaTlexlefhxakai": "紫色のレタスの木。巻いた葉を持ち、酢作りに使う。",
		"pudalTlexlefp2sai": "トレシレフプウスア",
		"pudalS2kantaTlexlefp2sai": "シダほどの大きさの紫色のレタス植物。透き通った食べられる実をつける。",
		"pudalXabe": "シダ",
		"pudalS2kantaXabe": "森の地面に生える緑の植物。",
		"pudalAsfaXabeBuk2": "トレシレフシャフエスア • 低い",
		"pudalS2kantaAsfaXabeBuk2": "葉が地面から弧を描いて広がる低い紫色のシダ。",
		"pudalAsfaXabeWuk2": "トレシレフシャフエスア • 高い",
		"pudalS2kantaAsfaXabeWuk2": "葉が立ち上がる高い紫色のシダ。",
		"pudalAsfaXabeCel2": "トレシレフシャフエスア • 木",
		"pudalS2kantaAsfaXabeCel2": "大きな木に育つ高い紫色のシダ。",
		"pudalF2ma": "地衣類",
		"pudalS2kantaF2ma": "藻類と菌類。イマセ。",
		"pudalF2mafe1afai": "フウマフェツァフア",
		"pudalS2kantaF2mafe1afai": "枝分かれした柄が立ち上がる地衣類。",
		"pudalF2manl'asai": "フウマンクルアスア",
		"pudalS2kantaF2manl'asai": "平らな葉状の裂片を持つ地衣類。",
		"pudalF2mac6xai": "フウマチャーシア",
		"pudalS2kantaF2mac6xai": "岩や樹皮にこびりつく地衣類。",
		"pudalFe1af": "草",
		"pudalS2kantaFe1af": "シアン色の植物のような草。",
		"pudalC6x": "コケ",
		"pudalS2kantaC6x": "実は植物である小山。",
		"pudalCetkuo": "ツェトクウ",
		"pudalS2kantaCetkuo": "ふわふわしたトクサ（Equisetum praeltum）。",
		"pudalCakeo": "ツァケ",
		"pudalS2kantaCakeo": "骨のような尾を持つトクサ（Equisetum telmateia）。",
		"pudalFkohne": "フコネ",
		"pudalS2kantaFkohne": "海底に生える灰色の高い植物。三本の青緑色の茎と紫色の莢を持つ。",
		"pudalFkopse": "フコプセ",
		"pudalS2kantaFkopse": "海底に生える灰色の高い植物。根と青緑色の葉を持つ。",
		"cax2lHasoqte": "服",
		"cax2lHararo": "髪",
		"tsaqQaroxema": "髪",
		"c2na1aq": "ショート",
		"saf": "ロング",
		"cax2lS2qena": "体",
		"cax2lTahalaqaz": "アニメーション",
		"tahalaqazTabe": "待機",
		"tahalaqazKula": "泳ぐ",
		"tahalaqazKulaTabe": "泳ぎ待機",
		"tahalaqazN2ta": "飛ぶ",
		"sozaQaroxema": "コート",
		"sozaHunaqKp6te": "紋章",
		"sozaHunaqTaj2": "クラシック",
		"nasceteQaroxema": "ズボン",
		"nasceteUjoTaj2": "クラシック",
		"pat6Qaroxema": "靴",
		"pat6HunaqTaj2": "クラシック",
		"pat6HunaqKuhalai": "金装飾",
		"t2banuSefiQaroxema": "目",
		"t2banuSefiK6h6": "丸形",
		"weh2Qaroxema": "色",
		"weh2Kof": "カスタム色",
		"weh2KofQaroxema": "カスタム色",
		"weh2KofSoza": "コート",
		"weh2KofTox": "縁取り",
		"weh2KofC2h2": "肌",
		"weh2KofNascete": "ズボン",
		"weh2KofPat6": "靴",
		"weh2KofHar": "髪",
		"weh2KofTeru": "白目",
		"weh2KofMaltik": "虹彩",
		"swikez": "音楽",
		"ariaPukobestafCatsiina": "夕暮れモードを切り替え",
		"ariaPukobestafKama": "夕暮れのレベル",
		"ariaVet6limaCatsiina": "天気",
		"vet6limaMaha": "霧",
		"vet6limaHata": "雨",
		"vet6limaKatak": "雹",
		"vet6lima1afa": "雪",
		"g2zKsaka": "オーロラ",
		"webglNeSubtenata": "お使いのブラウザはWebGLをサポートしていません。ブラウザを更新してください。",
		"webglDetalo": "カジーテはWebGLが必要です。ブラウザを更新するか、GPU設定を確認してください。",
		"webglReprovi": "再試行",
		"ariaEniriNala": "メインワールドに入る。",
		"saxeiNala": "ワールドを作成または読み込む",
		"nalaKsaka": "ワールド",
		"nalaCafas": "シード",
		"catsiinaKf2Nala": "作成",
		"nalaLimigita": "世界を現在の形に制限する",
		"planedoGlobo": "球体",
		"planedoPlata": "正積地球地図",
		"nalaSavitaCatsara": "保存済みワールド",
		"nalaQun2": "保存されたワールドはまだありません",
		"ariaNalaRestauri": "再開",
		"ariaNalaH2li": "削除",
		"ariaNalaDuobligi": "複製",
		"catsiinaVetlaqiEliri": "保存してワールドから出る。",
		"hate2Grafika": "グラフィック",
		"hate2Sapse1i": "フレームレート",
		"grafikaAuto": "自動",
		"grafikaLow": "低",
		"grafikaMedium": "中",
		"grafikaHigh": "高",
		"sapse1i30": "0o16 フレーム / He",
		"sapse1i60": "0o34 フレーム / He",
		"sapse1iMax": "最大",
		"catsiinaKev2fe": "パフォーマンステスト",
		"hate2Haku1o": "設定",
		"catsiinaSono": "音",
		"catsiinaFamaf": "背景ノイズ",
		"ariaGaweCatsiina": "言語",
		"hate2Gawe": "言語"
	};
}));
// kanta/gawe/baskakefani/km.ts
var km_exports = /* @__PURE__ */ __exportAll({ KM: () => KM });
var KM;
var init_km = __esmMin((() => {
	KM = {
		"hate2Aranis": "អារានីស",
		"hate2Kaxte": "កាយិតេ",
		"ksakat2xaKaxte": "លុតា-អិហិស, លាមិថឺ-កាឆតេ",
		"ku3a": "ចូល",
		"catsiinaKata": "ដើរ",
		"catsiinaH2se": "ទស្សនា",
		"catsiinaHasoqte": "សម្លៀកបំពាក់",
		"catsiinaHelpo": "ជំនួយ",
		"hate2Sxargxo": "ពិភពលោក",
		"b6tem2Subskribo": "កំពុងសាងសង់។",
		"b6tem2Satalo": "ហ្សីហ្គូរ៉ាត់កំពុងឡើង។",
		"b6tem2Maha": "អ័ព្ទហូរកាត់ជ្រលង។",
		"cac2w2qNordo": "ជ",
		"kamaH2se": "ទស្សនា",
		"catlaqB6teq": "អូស",
		"kamaKata": "ដើរ",
		"catlaqHata": "WASD",
		"kamaSahax": "រត់",
		"catlaqSahax": "Shift",
		"kamaPuha": "លោត",
		"catlaqKp6Qun2sai": "Space",
		"kamaKu3a": "ចូលអាគារ",
		"catlaqKu3a": "E",
		"kamaBal2": "ផែនទី",
		"catlaqBal2": "M",
		"kamaSunta": "ចេញ",
		"catlaqSunta": "Esc",
		"kamaQaqun2": "អានកំណត់ត្រានៅប៉ម",
		"catlaqPete": "ចុច",
		"kamaKaj2": "បញ្ជា",
		"zeGeq": "ភ្លក់",
		"zeFsata": "ដេក",
		"zeSabok": "ក្រោក",
		"hate2Bal2": "ផែនទី",
		"qoxaC2q": "រង្វង់",
		"qoxaT6hk2": "ពេជ្រ",
		"qoxaQotawa": "ការ៉េ",
		"hate2Hak6h6": "ផ្លូវ",
		"ksakat2xaHelpo": "កំណត់ត្រាជំនួយអំពីទីក្រុង",
		"caxlefkakaiP2d2": "នរណាម្នាក់បានចូលរួម។",
		"caxlefkakaiSunta": "នរណាម្នាក់បានចាកចេញ។",
		"m7xFok0": "ផុកិមាសឺ • ឆីក",
		"m7xFok1": "ផុកិមាសឺ • ងាតិវា",
		"m7xFok2": "ផុកិមាសឺ • តុលឆឺ",
		"m7xTla0": "ត្លាតិវា • តុកិ",
		"m7xTla1": "ត្លាតិវា • តិក",
		"m7xTla2": "ត្លាតិវា • លាមិថ",
		"m7xPik0": "ពីកសេត្លេឆលេផពិសឺ",
		"m7xFok0Lac2": "នំប៉័ងលីខេន មានប៉ាវសាច់ទាខាងក្នុង។",
		"m7xFok1Lac2": "ទឹកខ្មេះត្សាហាល និងត្រីទឹកកក។",
		"m7xFok2Lac2": "ទឹកខ្មេះត្សាហាល ពីងពាងសមុទ្រ ត្រីទឹកកក និងស្លេហ្វ។",
		"m7xTla0Lac2": "ទឹកខ្មេះ ទឹកដោះគោ ជីអង្កាម និងទឹកមានពពុះ។",
		"m7xTla1Lac2": "ទឹកខ្មេះ ម្ទេស យូស៊ុ ជីអង្កាម និងទឹកមានពពុះ។",
		"m7xTla2Lac2": "ទឹកខ្មេះ ទឹកប៊ីច ជីអង្កាម និងតែប៊ឺហ្គាម៉ុត។",
		"m7xPik0Lac2": "ត្រជាក់ មានទឹក និងផ្អែមបន្តិច។",
		"vepaqS2kantaKap2": "ផ្ទះ។",
		"vepaqS2kantaGeqqa": "កន្លែងបរិភោគអាហាររួម។",
		"vepaqS2kantaKasafeo": "បន្ទប់ប្រជុំ។",
		"vepaqS2kantaStacioxipo": "ស្ថានីយ។",
		"vepaqS2kantaTuro": "អគារខ្ពស់។",
		"vepaqS2kantaSanktejo": "មជ្ឈមណ្ឌល។",
		"thalaTanek": "ជាន់",
		"thalaT6hk2": "ពេជ្រ",
		"thalaK2x2": "បាទ",
		"thalaCeh2": "ទេ",
		"thalaVepaqHunaq": "ប្រភេទ",
		"thalaRaqa": "ទីតាំង",
		"hate2Inqoxa": "ព័ត៌មាន",
		"ariaInqoxaCatsiina": "បើកព័ត៌មាន",
		"ariaPukxeiCatsiina": "បិទ",
		"cax2lPaq": "អាគារ",
		"m7x": "អាហារ",
		"cax2lHapudal": "ប្រភេទ",
		"cax2lHaskek2": "វត្ថុ",
		"hateT6lima": "ផែនដី",
		"hateIikzehziisla": "អិក្រេហរិសលា",
		"hateSkek2": "វត្ថុ",
		"skek2Kaj2": "ទូកសាតាឡា",
		"skek2S2kantaKaj2": "ទូកពណ៌បៃតងមានឆ្នូតពណ៌លឿង។",
		"skek2Kaj2Kozunu": "ទូកឈើប៊ឺរ",
		"skek2S2kantaKaj2Kozunu": "ទូកឈើប៊ឺរមានចង្វារមួយ។",
		"skek2Kofa": "តុ",
		"skek2S2kantaKofa": "តុឈើមានកៅអី។",
		"hatePaga": "សត្វ",
		"pudalLiixkupukai": "បេរ៉ូ",
		"pudalS2kantaLiixkupukai": "ចាហួយសិតរាងវែង មានជួរសិតប្រាំបី។",
		"pudalLiixcaxlefai": "នេមីអូបស៊ីស",
		"pudalS2kantaLiixcaxlefai": "ចាហួយសិតរាងមូល មានកំពូលមាត់បួន។",
		"pudalPleŭrobrakia": "ប្លឿរ៉ូប្រាគីអា",
		"pudalS2kantaPleŭrobrakia": "ចាហួយសិតមូលតូច មានអង់តែនវែងពីរ។",
		"pudalTq2wa": "ត្រីទឹកកក",
		"pudalS2kantaTq2wa": "ត្រីស្ទើរតែថ្លា ដែលគ្មានហេម៉ូក្លូប៊ីន។",
		"pudalTolxu": "ពីងពាងសមុទ្រ",
		"pudalS2kantaTolxu": "សត្វមានជើងប្រាំបី វែងខ្លាំង។",
		"pudalNeĝotemek": "បក្សីព្រិល",
		"pudalS2kantaNeĝotemek": "សត្វសមុទ្រពណ៌សសុទ្ធ ហើរពីលើបឹង និងទន្លេ។",
		"pudalJosce": "យុឆចេ",
		"pudalS2kantaJosce": "សត្វរស់នៅលើដើមឈើ មានជើងប្រាំមួយ សំបកមានស្រទាប់នៅខ្នង និងតង់តាកូលមុខបួន។",
		"pudalTp2kaKuntoqu": "ទីភីកា គុនតុក",
		"pudalS2kantaTp2kaKuntoqu": "សត្វហែលទឹកប្រៃស្តើង មានច្រមុះពីរស្នឹង និងកន្ទុយពីរទង។",
		"pudalTp2kaF2m2su": "ទីភីកា ហ្វឺមឺស៊ូ",
		"pudalS2kantaTp2kaF2m2su": "សត្វហែលទឹកប្រៃ មានព្រុយធំៗជាគូ និងកន្ទុយសំប៉ែត។",
		"pudalTp2kaSozasu": "ទីភីកា សូសាស៊ូ",
		"pudalS2kantaTp2kaSozasu": "សត្វហែលទឹកប្រៃពោះធំ មានព្រុយខ្ពស់។",
		"pudalTp2kaTintaj2su": "ទីភីកា ទីនតាស៊ូ",
		"pudalS2kantaTp2kaTintaj2su": "សត្វទឹកប្រៃរាងដូចត្រីរដ្ឋ មានខ្លួនសំប៉ែតជាថាស និងកន្ទុយវែង។",
		"pudalTp2kaM2m2": "ទីភីកា មឺមឺ",
		"pudalS2kantaTp2kaM2m2": "សត្វហែលទឹកប្រៃតូចស្តើងថ្លា ស្រដៀងនឹងសាល់ ឬអំពែទឹក។",
		"pudalTp2kaVehposu": "ទីភីកា វេហ្វូស៊ូ",
		"pudalS2kantaTp2kaVehposu": "សត្វវារៈទឹកប្រៃវែងរាងដូចដង្កូវ។",
		"pudalPhane": "ពខានេ",
		"pudalS2kantaPhane": "សត្វរាងពាងធំមានរន្ធនៅកណ្តាល រស់នៅបាតសមុទ្រ។",
		"pudalPha3e": "ពខាត្លេ",
		"pudalS2kantaPha3e": "សត្វតូចមានដៃបួន និងតង់តាកូលពណ៌ស្វាយដប់ប្រាំមួយ។",
		"hateXa3e": "រុក្ខជាតិ",
		"pudalBetulo": "លាមិថ",
		"pudalS2kantaBetulo": "ដើមឈើដែលមានឈើពណ៌ស។",
		"pudalLariko": "តាកសាល",
		"pudalS2kantaLariko": "ដើមឈើម្ជុលភ្នំ មានម្ជុលពណ៌មាសនៅរដូវស្លឹកឈើជ្រុះ។",
		"pudalTlexlefhxakai": "ត្លេឆលេផហឆាកឺ",
		"pudalS2kantaTlexlefhxakai": "ដើមសាឡាត់ពណ៌ស្វាយ មានស្លឹករមួល ហើយប្រើធ្វើទឹកខ្មេះ។",
		"pudalTlexlefp2sai": "ត្លេឆលេផពិសឺ",
		"pudalS2kantaTlexlefp2sai": "រុក្ខជាតិសាឡាត់ពណ៌ស្វាយទំហំប៉ុនហ្វឺន មានផ្លែថ្លាដែលអាចបរិភោគបាន។",
		"pudalXabe": "បណ្ណង្គជាតិ",
		"pudalS2kantaXabe": "រុក្ខជាតិពណ៌បៃតងដែលដុះលើដីព្រៃ។",
		"pudalAsfaXabeBuk2": "ត្លេឆលេផឆាភេសឺ • ទាប",
		"pudalS2kantaAsfaXabeBuk2": "បណ្ណង្គជាតិពណ៌ស្វាយទាប មានស្លឹកកោងចេញពីដី។",
		"pudalAsfaXabeWuk2": "ត្លេឆលេផឆាភេសឺ • ខ្ពស់",
		"pudalS2kantaAsfaXabeWuk2": "បណ្ណង្គជាតិពណ៌ស្វាយខ្ពស់ មានស្លឹកឈរ។",
		"pudalAsfaXabeCel2": "ត្លេឆលេផឆាភេសឺ • ដើមឈើ",
		"pudalS2kantaAsfaXabeCel2": "បណ្ណង្គជាតិពណ៌ស្វាយខ្ពស់ ដែលដុះជាដើមឈើធំ។",
		"pudalF2ma": "កវកាប្យ",
		"pudalS2kantaF2ma": "សារាយ និងផ្សិត។ អ៊ីម៉ាសេ។",
		"pudalF2mafe1afai": "ផិមាផេត្សាផឺ",
		"pudalS2kantaF2mafe1afai": "កវកាប្យមានដើមសាខាឈរ។",
		"pudalF2manl'asai": "ផិមាង្លាសឺ",
		"pudalS2kantaF2manl'asai": "កវកាប្យមានបន្ទះស្លឹកសំប៉ែត។",
		"pudalF2mac6xai": "ផិមាច៏ឆឺ",
		"pudalS2kantaF2mac6xai": "កវកាប្យជាប់នៅលើថ្ម និងសំបកឈើ។",
		"pudalFe1af": "ស្មៅ",
		"pudalS2kantaFe1af": "ស្មៅដូចជារុក្ខជាតិពណ៌ស៊ីយ៉ង់។",
		"pudalC6x": "ស្លែ",
		"pudalS2kantaC6x": "គំនរដែលតាមពិតជារុក្ខជាតិ។",
		"pudalCetkuo": "ត្សេតកិ",
		"pudalS2kantaCetkuo": "រុក្ខជាតិឡើងសំបកទន់ ( Equisetum praeltum )។",
		"pudalCakeo": "ត្សាកេ",
		"pudalS2kantaCakeo": "រុក្ខជាតិដូចជាកន្ទុយឆ្អឹង ( Equisetum telmateia )។",
		"pudalFkohne": "ផ្កុហ្នេ",
		"pudalS2kantaFkohne": "រុក្ខជាតិបាតសមុទ្រខ្ពស់ពណ៌ប្រផេះ មានដើមពណ៌ខៀវបៃតងបី និងផ្លែពណ៌ស្វាយ។",
		"pudalFkopse": "ផ្កុព្សេ",
		"pudalS2kantaFkopse": "រុក្ខជាតិបាតសមុទ្រខ្ពស់ពណ៌ប្រផេះ មានឫស និងស្លឹកពណ៌ខៀវបៃតង។",
		"cax2lHasoqte": "សម្លៀកបំពាក់",
		"cax2lHararo": "សក់",
		"tsaqQaroxema": "សក់",
		"c2na1aq": "ខ្លី",
		"saf": "វែង",
		"cax2lS2qena": "រាងកាយ",
		"cax2lTahalaqaz": "ចលនា",
		"tahalaqazTabe": "នៅស្ងៀម",
		"tahalaqazKula": "ហែលទឹក",
		"tahalaqazKulaTabe": "ហែលទឹកស្ងៀម",
		"tahalaqazN2ta": "ហោះ",
		"sozaQaroxema": "អាវធំ",
		"sozaHunaqKp6te": "និមិត្តសញ្ញា",
		"sozaHunaqTaj2": "បុរាណ",
		"nasceteQaroxema": "ខោ",
		"nasceteUjoTaj2": "បុរាណ",
		"pat6Qaroxema": "ស្បែកជើង",
		"pat6HunaqTaj2": "បុរាណ",
		"pat6HunaqKuhalai": "ស្រោបមាស",
		"t2banuSefiQaroxema": "ភ្នែក",
		"t2banuSefiK6h6": "មូល",
		"weh2Qaroxema": "ពណ៌",
		"weh2Kof": "ពណ៌ផ្ទាល់ខ្លួន",
		"weh2KofQaroxema": "ពណ៌ផ្ទាល់ខ្លួន",
		"weh2KofSoza": "អាវធំ",
		"weh2KofTox": "គែម",
		"weh2KofC2h2": "ស្បែក",
		"weh2KofNascete": "ខោ",
		"weh2KofPat6": "ស្បែកជើង",
		"weh2KofHar": "សក់",
		"weh2KofTeru": "សភ្នែក",
		"weh2KofMaltik": "អាយរីស",
		"swikez": "តន្ត្រី",
		"ariaPukobestafCatsiina": "ប្តូររបៀបព្រលប់",
		"ariaPukobestafKama": "កម្រិតព្រលប់",
		"ariaVet6limaCatsiina": "អាកាសធាតុ",
		"vet6limaMaha": "អ័ព្ទ",
		"vet6limaHata": "ភ្លៀង",
		"vet6limaKatak": "ព្រិលកក",
		"vet6lima1afa": "ព្រិល",
		"g2zKsaka": "អូរ៉ូរ៉ា",
		"webglNeSubtenata": "កម្មវិធីរុករករបស់អ្នកមិនគាំទ្រ WebGL ទេ។ សូមធ្វើបច្ចុប្បន្នភាពកម្មវិធីរុករករបស់អ្នកសម្រាប់បទពិសោធន៍ពេញលេញ។",
		"webglDetalo": "កាជីតេ ត្រូវការ WebGL ដើម្បីដំណើរការ។ សូមធ្វើបច្ចុប្បន្នភាពកម្មវិធីរុករករបស់អ្នក ឬពិនិត្យការកំណត់ GPU របស់អ្នក។",
		"webglReprovi": "ព្យាយាមម្តងទៀត",
		"ariaEniriNala": "ចូលពិភពលោកចម្បង។",
		"saxeiNala": "បង្កើត ឬ ផ្ទុកពិភពលោក",
		"nalaKsaka": "ពិភពលោក",
		"nalaCafas": "ពូជ",
		"catsiinaKf2Nala": "បង្កើត",
		"nalaLimigita": "កំណត់ពិភពលោកតាមទម្រង់បច្ចុប្បន្ន",
		"planedoGlobo": "ស្វែងភព",
		"planedoPlata": "ផែនទី Equal Earth",
		"nalaSavitaCatsara": "ពិភពលោកដែលបានរក្ទក់",
		"nalaQun2": "មិនទាន់មានពិភពលោកដែលបានរក្ទក់ទេ",
		"ariaNalaRestauri": "បន្ត",
		"ariaNalaH2li": "លុប",
		"ariaNalaDuobligi": "ចម្លង",
		"catsiinaVetlaqiEliri": "រក្ទក់ និង ចេញពីពិភពលោក។",
		"hate2Grafika": "ក្រាហ្វិក",
		"hate2Sapse1i": "អត្រាស៊ុម",
		"grafikaAuto": "ស្វ័យប្រវត្តិ",
		"grafikaLow": "ទាប",
		"grafikaMedium": "មធ្យម",
		"grafikaHigh": "ខ្ពស់",
		"sapse1i30": "0o16 ហ្វ្រេម / He",
		"sapse1i60": "0o34 ហ្វ្រេម / He",
		"sapse1iMax": "អតិបរមា",
		"catsiinaKev2fe": "ការសាកល្បងសមត្ថភាព",
		"hate2Haku1o": "ការកំណត់",
		"catsiinaSono": "សំឡេង",
		"catsiinaFamaf": "សំឡេងផ្ទៃខាងក្រោយ",
		"ariaGaweCatsiina": "ភាសា",
		"hate2Gawe": "ភាសា"
	};
}));
// kanta/gawe/baskakefani.ts
const skakefani = { aih: AIH };
const GAWEP2SA = {
	eo: () => Promise.resolve().then(() => (init_eo(), eo_exports)).then((gaweKek) => gaweKek.EO),
	en: () => Promise.resolve().then(() => (init_en(), en_exports)).then((gaweKek) => gaweKek.EN),
	ja: () => Promise.resolve().then(() => (init_ja(), ja_exports)).then((gaweKek) => gaweKek.JA),
	km: () => Promise.resolve().then(() => (init_km(), km_exports)).then((gaweKek) => gaweKek.KM)
};
const sukf2qiS2kanta = {};
function vefalGaweK2fe(gawe) {
	if (skakefani[gawe]) return Promise.resolve();
	const k2fe = GAWEP2SA[gawe];
	if (!k2fe) return Promise.resolve();
	if (!sukf2qiS2kanta[gawe]) sukf2qiS2kanta[gawe] = k2fe().then((cax2l) => {
		skakefani[gawe] = cax2l;
	}).catch(() => {
		delete sukf2qiS2kanta[gawe];
	});
	return sukf2qiS2kanta[gawe];
}
const Hagawe = [
	"aih",
	"eo",
	"en",
	"ja",
	"km"
];
const GAWEKSAKA = {
	aih: "ꞁȷ̀ɹ ſɭˬɔ",
	eo: "Esperanto",
	en: "English",
	ja: "日本語",
	km: "ភាសាខ្មែរ"
};
let tikGawe = "aih";
const pudalKsakaCsara = /* @__PURE__ */ new Set([
	"pudalBetulo",
	"pudalLariko",
	"pudalTlexlefhxakai",
	"pudalTlexlefp2sai",
	"pudalXabe",
	"pudalF2ma",
	"pudalF2mafe1afai",
	"pudalF2manl'asai",
	"pudalF2mac6xai",
	"pudalFe1af",
	"pudalC6x",
	"pudalCetkuo",
	"pudalCakeo"
]);
const vepaqHunaqKsakaCsara = /* @__PURE__ */ new Set([
	"vepaqHunaqKap2",
	"vepaqHunaqGeqqa",
	"vepaqHunaqKasafeo",
	"vepaqHunaqStacioxipo",
	"vepaqHunaqTuro",
	"vepaqHunaqSanktejo"
]);
function ksan2Ksaka(ca3aq) {
	if (tikGawe === "aih") return null;
	if (!/^(vepaqKsaka|swikez|m7xFok|m7xTla|m7xPik)\d+$/.test(ca3aq) && !pudalKsakaCsara.has(ca3aq) && !vepaqHunaqKsakaCsara.has(ca3aq)) return null;
	const aihQoxa = skakefani.aih[ca3aq];
	if (!aihQoxa) return null;
	const ksaka = aihQoxa.split("•").map((ksakaKek) => ipaAlGawe(gkAlIpa(ksakaKek.trim()), tikGawe)).join(" • ");
	if (!ksaka) return null;
	return ksaka.charAt(0).toUpperCase() + ksaka.slice(1);
}
function skakef(ca3aq) {
	const xaqadiS2bana = (skakefani[tikGawe] || skakefani.aih)[ca3aq];
	if (xaqadiS2bana !== void 0 && xaqadiS2bana !== "") return xaqadiS2bana;
	const tboKsaka = ksan2Ksaka(ca3aq);
	if (tboKsaka) return tboKsaka;
	return xaqadiS2bana || ca3aq;
}
function k2reiGaweSe(gawe) {
	tikGawe = gawe;
	document.documentElement.lang = gawe;
	if (gawe === "aih") document.body.classList.remove("tapufal");
	else {
		document.body.classList.remove("cepufal");
		document.body.classList.add("tapufal");
	}
	document.querySelectorAll("[data-oskakefani]").forEach((kek) => {
		const ca3aq = kek.getAttribute("data-oskakefani");
		if (ca3aq) {
			const tboS2bana = skakef(ca3aq);
			if (tboS2bana !== ca3aq) kek.textContent = tboS2bana;
		}
	});
	document.querySelectorAll("[data-oskakefani-aria]").forEach((kek) => {
		const ca3aq = kek.getAttribute("data-oskakefani-aria");
		if (ca3aq) {
			const tboS2bana = skakef(ca3aq);
			if (tboS2bana !== ca3aq) kek.setAttribute("aria-label", tboS2bana);
		}
	});
	document.querySelectorAll("[data-oskakefani-aria=\"ariaGaweCatsiina\"]").forEach((kek) => {
		kek.textContent = kek.id === "butKu1oGawe" ? skakef("ariaGaweCatsiina") + " • " + (GAWEKSAKA[gawe] ?? gawe.toUpperCase()) : gawe.toUpperCase();
	});
	try {
		localStorage.setItem("aranis-gawe", gawe);
	} catch {}
	try {
		const ruva = new URL(window.location.href);
		if (gawe === "aih") ruva.searchParams.delete("lang");
		else ruva.searchParams.set("lang", gawe);
		window.history.replaceState(null, "", ruva.toString());
	} catch {}
	if (gawe !== "aih") document.querySelectorAll("a").forEach((k6h6) => {
		const href = k6h6.href;
		if (!href || href.startsWith("#")) return;
		try {
			const k6h6Ruva = new URL(decodeURIComponent(href), window.location.href);
			k6h6Ruva.searchParams.set("lang", gawe);
			k6h6.href = k6h6Ruva.toString();
		} catch {}
	});
	k2reiVacepuSe();
	window.dispatchEvent(new CustomEvent("gaweVasaka"));
}
function k2reiGawe(gawe) {
	if (skakefani[gawe]) {
		k2reiGaweSe(gawe);
		return Promise.resolve();
	}
	return vefalGaweK2fe(gawe).then(() => {
		k2reiGaweSe(gawe);
	});
}
function k2reiVacepuSe() {
	if (tikGawe !== "aih" || typeof vacepu !== "function") return;
	try {
		vacepu("aih");
	} catch {}
}
async function catsaraGawe(gawe) {
	if (!Hagawe.includes(gawe)) return;
	await k2reiGawe(gawe);
}
let gaweVula = null;
function s2tasCe3eGawe() {
	document.querySelectorAll("[data-gawe]").forEach((kek) => {
		const gawe = kek.dataset.gawe || "";
		kek.setAttribute("aria-pressed", String(gawe === tikGawe));
	});
}
function k2reiGaweCatsara(kuba) {
	kuba.querySelectorAll("button[data-gawe]").forEach((kek) => kek.remove());
	const eliriCatsiina = document.getElementById(kuba.id + "Eliri");
	for (const gawe of Hagawe) {
		const catsiina = document.createElement("button");
		catsiina.dataset.gawe = gawe;
		catsiina.textContent = GAWEKSAKA[gawe] ?? gawe.toUpperCase();
		if (eliriCatsiina && eliriCatsiina.parentElement === kuba) kuba.insertBefore(catsiina, eliriCatsiina);
		else kuba.appendChild(catsiina);
	}
}
async function sukf2qiGawe(gawe, cal) {
	const kant2 = gawe === tikGawe;
	await catsaraGawe(gawe);
	s2tasCe3eGawe();
	k2reiVacepuSe();
	if (!kant2) cal();
}
function sax0baGaweN2tanuon() {
	const vulaKuba = document.getElementById("gaweVula");
	if (vulaKuba) k2reiGaweCatsara(vulaKuba);
	gaweVula = vulaKuba ? kf2S2k61o("gaweVula", s2tasCe3eGawe) : null;
	vulaKuba?.addEventListener("click", (cal) => {
		const catsiina = cal.target.closest("button[data-gawe]");
		if (!catsiina) return;
		sukf2qiGawe(catsiina.dataset.gawe || "", () => gaweVula?.kobe());
	});
}
function b6keweGawe() {
	try {
		const s2karanu = new URLSearchParams(window.location.search).get("lang");
		if (s2karanu && Hagawe.includes(s2karanu)) return s2karanu;
	} catch {}
	try {
		const vetlaqita = localStorage.getItem("aranis-gawe");
		if (vetlaqita && Hagawe.includes(vetlaqita)) return vetlaqita;
	} catch {}
	return "aih";
}
async function saxeGawe() {
	await k2reiGawe(b6keweGawe());
	sax0baGaweN2tanuon();
	document.getElementById("butGawe")?.addEventListener("click", () => gaweVula?.h6w6i());
	document.getElementById("butKu1oGawe")?.addEventListener("click", () => gaweVula?.h6w6i());
	s2tasCe3eGawe();
	window.addEventListener("popstate", () => {
		k2reiGawe(b6keweGawe());
	});
	window.addEventListener("gaweVasaka", s2tasCe3eGawe);
}
if (typeof document !== "undefined") {
	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
		saxeGawe();
	});
	else saxeGawe();
}
// kanta/s2cel2f/nala.ts
const MONDASXLOSILO = "aranis-hanala";
const AKTIVASXLOSILO = "aranis-kxe-nala";
let aktivaNalaMemoro = null;
function vefalHanala() {
	try {
		const ne1anesai = localStorage.getItem(MONDASXLOSILO);
		if (!ne1anesai) return [];
		const vop2 = JSON.parse(ne1anesai);
		if (!Array.isArray(vop2)) return [];
		const hanala = [];
		for (const kek of vop2) {
			const k2reiNalata = k2reiNala(kek);
			if (k2reiNalata) hanala.push(k2reiNalata);
		}
		return hanala;
	} catch {
		return [];
	}
}
function k2reiNala(ne1anesai) {
	if (!ne1anesai || typeof ne1anesai !== "object") return null;
	const vop2 = ne1anesai;
	if (typeof vop2.id !== "string" || vop2.id === "") return null;
	return {
		id: vop2.id,
		ca3aq: typeof vop2.ca3aq === "string" ? vop2.ca3aq : "",
		ksaka: typeof vop2.ksaka === "string" ? vop2.ksaka : "",
		smino: typeof vop2.smino === "string" ? vop2.smino : "",
		tif: typeof vop2.tif === "number" ? vop2.tif : 0,
		limigita: vop2.limigita === true,
		pudalsukf2q: Array.isArray(vop2.pudalsukf2q) ? vop2.pudalsukf2q.filter((ksaka) => typeof ksaka === "string") : []
	};
}
function vefalAktivanId() {
	try {
		return localStorage.getItem(AKTIVASXLOSILO) || "";
	} catch {
		return "";
	}
}
function tikNala() {
	if (aktivaNalaMemoro) return aktivaNalaMemoro.nala;
	const id = vefalAktivanId();
	if (!id) return null;
	const nala = vefalHanala().find((m) => m.id === id) ?? null;
	aktivaNalaMemoro = {
		id,
		nala
	};
	return nala;
}
function tikRuva() {
	return (tikNala()?.smino ?? "").trim();
}
function tikLimigita() {
	return tikNala()?.limigita === true;
}
// kanta/nala/ruva.ts
const FNVSAXEO = 0x811c9dc5;
const FNVPLIIGO = 16777619;
function ruvaDeS2bana(s2banani) {
	let ruvaK2fe = FNVSAXEO;
	for (let saxeni = 0; saxeni < s2banani.length; saxeni++) {
		ruvaK2fe ^= s2banani.charCodeAt(saxeni);
		ruvaK2fe = Math.imul(ruvaK2fe, FNVPLIIGO);
	}
	ruvaK2fe ^= ruvaK2fe >>> 13;
	ruvaK2fe = Math.imul(ruvaK2fe, 625341585);
	ruvaK2fe ^= ruvaK2fe >>> 11;
	return ruvaK2fe >>> 0;
}
function subRuva(tk2ni, qar6xe) {
	let ruvaK2fe = tk2ni + Math.imul(qar6xe + 1, 0x9e3779b1) | 0;
	ruvaK2fe ^= ruvaK2fe >>> 14;
	ruvaK2fe = Math.imul(ruvaK2fe, 0x85ebca77);
	ruvaK2fe ^= ruvaK2fe >>> 11;
	return ruvaK2fe >>> 0;
}
// kanta/nala/csararuvasai.ts
const KANALOKONTINENTO = 1;
const KANALOJaqo = 2;
const KANALOHAKHACAHT2 = 3;
const KANALOONDETOJ = 4;
const KANALOPLANTOJ = 5;
const KANALOBESTOJ = 8;
const KANALOMONTARASEMO = 9;
const KANALOKARAKT6LIMA = 10;
const KANALO1ASA1EQAI = 11;
const KONTINENTASKALO = 17408;
const JAQOSAHAKANI = 7168;
const HAKILASKALO = 4608;
const ONDETASKALO = 1664;
const KONTINENTAFORTO = 2944;
const KONTINENTAL6DA = 128;
const JAQOFORTO = 2304;
const HAKILAFORTO = 768;
const ONDETAFORTO = 512;
const KONTINENTAMEDIANO = .5;
const MONTARAKVANTILO = .875;
const MONTARASOJLLO = 5 / 64;
const MONTARASOJLHI = .125;
const KARAKTERABAZO = 7 / 8;
const KARAKTERAVARIO = .75;
const BIOMOJAQO = 1;
const BIOMOVALO = 2;
const BIOMOEBENAJXO = 3;
const BIOMOAKVAJPLANTOJ = 4;
const BIOMOEKVIZETO = 5;
const BESTOAKVA = 1;
const BESTOPETRELA = 2;
const BESTONPC = 4;
const FONTAMINIMUMAL6DA = 1024;
const FONTADISTANCO = 2048;
const FONTAKVANTO = 20;
const FONTAFLUO = 16;
const PLANEDOFORTO = 1.625;
const PLANEDOFORTO2 = 6.625;
const PLANEDOTERPROCENTO = 41 / 64;
const PLANEDOMONTOJ = 60;
function miksu(a, b, s) {
	let n = Math.imul(a, 461845907) ^ Math.imul(b, 668265261) ^ s | 0;
	n = Math.imul(n ^ n >>> 13, 0x85ebca6b);
	return ((n ^ n >>> 11) >>> 0) / 4294967296;
}
function famaf(x, z, s) {
	const ix = Math.floor(x), iz = Math.floor(z);
	const fx = x - ix, fz = z - iz;
	const u = xaha(fx);
	const v = xaha(fz);
	const a = miksu(ix, iz, s);
	const b = miksu(ix + 1, iz, s);
	const c = miksu(ix, iz + 1, s);
	const d = miksu(ix + 1, iz + 1, s);
	return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function multoblaFamaf(x, z, oktoj, s) {
	let tlunakani = 0, s2karanu = 1, xiix2q = 0, f = 1;
	for (let i = 0; i < oktoj; i++) {
		tlunakani += s2karanu * famaf(x * f, z * f, s + i * 5369127);
		xiix2q += s2karanu;
		s2karanu *= .5;
		f *= 2;
	}
	return tlunakani / xiix2q;
}
function kresto(x, z, oktoj, s) {
	let tlunakani = 0, s2karanu = 1, xiix2q = 0, f = 1;
	for (let i = 0; i < oktoj; i++) {
		const n = famaf(x * f, z * f, s + i * 668265261);
		const k = 1 - Math.abs(2 * n - 1);
		tlunakani += k * k * s2karanu;
		xiix2q += s2karanu;
		s2karanu *= .5;
		f *= 2;
	}
	return tlunakani / xiix2q;
}
function miksu3(a, b, c, s) {
	let n = Math.imul(a, 461845907) ^ Math.imul(b, 668265261) ^ Math.imul(c, 374761393) ^ s | 0;
	n = Math.imul(n ^ n >>> 13, 0x85ebca6b);
	n = Math.imul(n ^ n >>> 11, 0xc2b2ae35);
	return ((n ^ n >>> 14) >>> 0) / 4294967296;
}
function famaf3(x, y, z, s) {
	const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
	const u = xaha(x - ix), v = xaha(y - iy), w = xaha(z - iz);
	const a = miksu3(ix, iy, iz, s), b = miksu3(ix + 1, iy, iz, s);
	const c = miksu3(ix, iy + 1, iz, s), d = miksu3(ix + 1, iy + 1, iz, s);
	const e = miksu3(ix, iy, iz + 1, s), f = miksu3(ix + 1, iy, iz + 1, s);
	const g = miksu3(ix, iy + 1, iz + 1, s), h = miksu3(ix + 1, iy + 1, iz + 1, s);
	const ab = a + (b - a) * u, cd = c + (d - c) * u;
	const ef = e + (f - e) * u, gh = g + (h - g) * u;
	const aba = ab + (cd - ab) * v;
	return aba + (ef + (gh - ef) * v - aba) * w;
}
function multoblaFamaf3(x, y, z, oktoj, s) {
	let tlunakani = 0, s2karanu = 1, xiix2q = 0, f = 1;
	for (let i = 0; i < oktoj; i++) {
		tlunakani += s2karanu * famaf3(x * f, y * f, z * f, s + i * 5369127);
		xiix2q += s2karanu;
		s2karanu *= .5;
		f *= 2;
	}
	return tlunakani / xiix2q;
}
function kresto3(x, y, z, oktoj, s) {
	let tlunakani = 0, s2karanu = 1, xiix2q = 0, f = 1;
	for (let i = 0; i < oktoj; i++) {
		const n = famaf3(x * f, y * f, z * f, s + i * 668265261);
		const k = 1 - Math.abs(2 * n - 1);
		tlunakani += k * k * s2karanu;
		xiix2q += s2karanu;
		s2karanu *= .5;
		f *= 2;
	}
	return tlunakani / xiix2q;
}
function vepaqNalaKozu(tk2ni, n, vepat6ni, tsiq, vem2, enQoxa, c2qSiraq = null) {
	const planedo = c2qSiraq === null;
	const siraq = c2qSiraq ?? 0, c2qPal6 = n - siraq * 2;
	const c2qX0 = tsiq[0] + siraq * vepat6ni, c2qZ0 = tsiq[1] + siraq * vepat6ni;
	const tsekeC2q = (raqaKek, kaqKek, surok) => Math.min(raqaKek, kaqKek) >= siraq + surok && Math.max(raqaKek, kaqKek) < siraq + c2qPal6 - surok;
	const sKontinento = subRuva(tk2ni, KANALOKONTINENTO);
	const sJaqo = subRuva(tk2ni, KANALOJaqo);
	const sHakhacaht2 = subRuva(tk2ni, KANALOHAKHACAHT2);
	const sOndetoj = subRuva(tk2ni, KANALOONDETOJ);
	const sPlantoj = subRuva(tk2ni, KANALOPLANTOJ);
	const sHapaga = subRuva(tk2ni, KANALOBESTOJ);
	const s1asa1eqai = subRuva(tk2ni, KANALO1ASA1EQAI);
	const N = n * n;
	const x0 = tsiq[0], z0 = tsiq[1];
	const centroX = x0 + (n - 1) * vepat6ni / 2;
	const centroZ = z0 + (n - 1) * vepat6ni / 2;
	const duono = (n - 1) * vepat6ni / 2;
	const planedaDirekto = (x, z) => {
		const lon = (x - centroX) / duono * Math.PI;
		let lat = (z - centroZ) / duono * (Math.PI / 2);
		lat = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, lat));
		const cl = Math.cos(lat);
		return [
			cl * Math.cos(lon),
			Math.sin(lat),
			cl * Math.sin(lon)
		];
	};
	const kontinentoj = [];
	const kontinentajHevem2 = new Float64Array(N);
	const c2h2Nala = new Uint8Array(N);
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
		const id = j * n + i;
		const ena = planedo || enQoxa(x, z);
		c2h2Nala[id] = ena ? 1 : 0;
		if (!ena) continue;
		let tutul;
		if (planedo) {
			const d = planedaDirekto(x, z);
			tutul = multoblaFamaf3(d[0] * PLANEDOFORTO, d[1] * PLANEDOFORTO, d[2] * PLANEDOFORTO, 5, sKontinento);
		} else tutul = multoblaFamaf(x / KONTINENTASKALO, z / KONTINENTASKALO, 5, sKontinento);
		kontinentajHevem2[id] = tutul;
		if (tsekeC2q(i, j, 0)) kontinentoj.push(tutul);
	}
	kontinentoj.sort((a, b) => a - b);
	const havecax2l = kontinentoj.length;
	const mediano = havecax2l > 0 ? kontinentoj[havecax2l >> 1] : KONTINENTAMEDIANO;
	const plosteq = havecax2l > 0 ? kontinentoj[Math.floor(havecax2l * MONTARAKVANTILO)] : KONTINENTAMEDIANO;
	const terSojlo = havecax2l > 0 ? kontinentoj[Math.floor(havecax2l * PLANEDOTERPROCENTO)] : mediano;
	const montoVap6zukani = KARAKTERABAZO + subRuva(tk2ni, KANALOKARAKT6LIMA) % 512 / 512 * KARAKTERAVARIO;
	function l6daElKontinento(x, z, tutul) {
		const jaqo = kresto(x / JAQOSAHAKANI, z / JAQOSAHAKANI, 5, sJaqo);
		const hakhacaht2 = multoblaFamaf(x / HAKILASKALO, z / HAKILASKALO, 3, sHakhacaht2) - .5;
		const ondetoj = multoblaFamaf(x / ONDETASKALO, z / ONDETASKALO, 4, sOndetoj) - .5;
		const kozui = (tutul - mediano) * KONTINENTAFORTO + KONTINENTAL6DA;
		const jaqoMasko = baz2Tona(plosteq - MONTARASOJLLO, plosteq + MONTARASOJLHI, tutul);
		return kozui + jaqo * jaqo * JAQOFORTO * jaqoMasko * montoVap6zukani + hakhacaht2 * HAKILAFORTO + ondetoj * ONDETAFORTO;
	}
	function planedaL6daNe(x, z, tutul) {
		const d = planedaDirekto(x, z);
		const hakhacaht2 = multoblaFamaf3(d[0] * PLANEDOFORTO2, d[1] * PLANEDOFORTO2, d[2] * PLANEDOFORTO2, 4, sHakhacaht2) - .5;
		const montoJaqo = kresto3(d[0] * 21 / 8, d[1] * 21 / 8, d[2] * 21 / 8, 4, sJaqo);
		const maro = multoblaFamaf3(d[0] * 19 / 8, d[1] * 19 / 8, d[2] * 19 / 8, 3, sOndetoj) - .5;
		const con = tutul - terSojlo;
		if (con > 0) {
			const altajxo = con * 4608 + 32;
			const montoMasko = baz2Tona(0, 1 / 8, con);
			return altajxo + hakhacaht2 * 256 + montoJaqo * montoJaqo * PLANEDOMONTOJ * montoMasko * montoVap6zukani * 4;
		}
		return Math.max(-1536, -256 + con * 5120 + maro * 192);
	}
	function l6da(x, z) {
		if (planedo) {
			const d = planedaDirekto(x, z);
			return planedaL6daNe(x, z, multoblaFamaf3(d[0] * PLANEDOFORTO, d[1] * PLANEDOFORTO, d[2] * PLANEDOFORTO, 5, sKontinento));
		}
		return l6daElKontinento(x, z, multoblaFamaf(x / KONTINENTASKALO, z / KONTINENTASKALO, 5, sKontinento));
	}
	function kvantiguL6da(l6daV) {
		return l6daV <= 0 ? l6daV : Math.round(l6daV / 64) * 64;
	}
	const hal6da = new Float32Array(N);
	let planedoKrado = null;
	function l6daKrado(x, z) {
		if (planedoKrado) {
			const fx = (x - x0) / vepat6ni, fz = (z - z0) / vepat6ni;
			const i = Math.max(0, Math.min(n - 2, Math.floor(fx)));
			const j = Math.max(0, Math.min(n - 2, Math.floor(fz)));
			const tx = Math.max(0, Math.min(1, fx - i));
			const tz = Math.max(0, Math.min(1, fz - j));
			const id = j * n + i;
			const a = hal6da[id], b = hal6da[id + 1];
			const c = hal6da[id + n], d = hal6da[id + n + 1];
			return kvantiguL6da(a + (b - a) * tx + (c - a) * tz + (a - b - c + d) * tx * tz);
		}
		const kx = x0 + Math.round((x - x0) / vepat6ni) * vepat6ni;
		const kz = z0 + Math.round((z - z0) / vepat6ni) * vepat6ni;
		return kvantiguL6da(l6daElKontinento(kx, kz, multoblaFamaf(kx / KONTINENTASKALO, kz / KONTINENTASKALO, 5, sKontinento)));
	}
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const id = j * n + i;
		const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
		if (planedo) hal6da[id] = kvantiguL6da(planedaL6daNe(x, z, kontinentajHevem2[id]));
		else hal6da[id] = kvantiguL6da(c2h2Nala[id] ? l6daElKontinento(x, z, kontinentajHevem2[id]) : l6da(x, z));
	}
	const tsasaMasko = new Uint8Array(N);
	const c2w2q = (i, j) => i < 0 || j < 0 || i >= n || j >= n ? false : c2h2Nala[j * n + i] === 1 && hal6da[j * n + i] < vem2;
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const id = j * n + i;
		if (!c2h2Nala[id] || hal6da[id] >= vem2) continue;
		if (c2w2q(i - 1, j) || c2w2q(i, j - 1)) continue;
		tsasaMasko[id] = 1;
	}
	const habs2 = new Uint8Array(N);
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const id = j * n + i;
		if (!c2h2Nala[id]) continue;
		const h = hal6da[id];
		if (h < vem2) {
			if (famaf(c2qX0 / 2304 + i - siraq, c2qZ0 / 2304 + j - siraq, s1asa1eqai) > .5) habs2[id] = 6;
			else habs2[id] = famaf(c2qX0 / 2304 + i - siraq, c2qZ0 / 2304 + j - siraq, sPlantoj) > .5 ? BIOMOAKVAJPLANTOJ : BIOMOEKVIZETO;
			continue;
		}
		if (planedo) {
			const lat = (j / (n - 1) - .5) * Math.PI;
			const d = planedaDirekto(x0 + i * vepat6ni, z0 + j * vepat6ni);
			const malseka = multoblaFamaf3(d[0] * 25 / 8, d[1] * 25 / 8, d[2] * 25 / 8, 3, sPlantoj);
			const absLat = Math.abs(lat);
			if (h > 1152) habs2[id] = BIOMOJAQO;
			else if (absLat > 19 / 64 * Math.PI || h > 1408) habs2[id] = BIOMOVALO;
			else if (absLat > .125 * Math.PI && absLat < 21 / 64 * Math.PI && malseka < 37 / 64) habs2[id] = BIOMOEBENAJXO;
			else if (h > 256) habs2[id] = malseka > 34 / 64 ? BIOMOEKVIZETO : BIOMOVALO;
			else habs2[id] = malseka > .5 ? BIOMOEKVIZETO : BIOMOEBENAJXO;
			continue;
		}
		if (h > 1152) habs2[id] = BIOMOJAQO;
		else if (h > 256) habs2[id] = BIOMOVALO;
		else habs2[id] = BIOMOEBENAJXO;
	}
	const hapaga = new Uint8Array(N);
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		const id = j * n + i;
		if (!c2h2Nala[id]) continue;
		const h = hal6da[id];
		if (h < vem2 + 32) {
			hapaga[id] |= BESTOAKVA;
			continue;
		}
		if (famaf((i - siraq) / 12, (j - siraq) / 12, sHapaga) > .875) hapaga[id] |= BESTOPETRELA;
		const v = i > 0 && i < n - 1 ? i - 1 : i;
		const w = i > 0 && i < n - 1 ? i + 1 : i;
		const p = j > 0 && j < n - 1 ? j - 1 : j;
		const q = j > 0 && j < n - 1 ? j + 1 : j;
		if (Math.max(Math.abs(hal6da[j * n + w] - hal6da[j * n + v]), Math.abs(hal6da[q * n + i] - hal6da[p * n + i])) / (2 * vepat6ni) < .375 && h > vem2 + 64) hapaga[id] |= BESTONPC;
	}
	const hakandidato = [];
	for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
		const id = j * n + i;
		if (!c2h2Nala[id]) continue;
		const h = hal6da[id];
		if (h < FONTAMINIMUMAL6DA) continue;
		let plosteq = h;
		for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
			if (di === 0 && dj === 0) continue;
			plosteq = Math.max(plosteq, hal6da[(j + dj) * n + i + di]);
		}
		if (h >= plosteq) hakandidato.push({
			id,
			h
		});
	}
	hakandidato.sort((a, b) => b.h - a.h);
	const hatsiq = [];
	const tsekeC2qId = (id) => tsekeC2q(id % n, Math.floor(id / n), 1);
	const c2qHakandidato = hakandidato.filter((c2qKek) => tsekeC2qId(c2qKek.id));
	const c2qPlosteq = c2qHakandidato.length;
	c2qHakandidato.push(...hakandidato.filter((c2qKek) => !tsekeC2qId(c2qKek.id)));
	let c2qVem2 = 0;
	for (const [kek, k] of c2qHakandidato.entries()) {
		if (kek < c2qPlosteq && hatsiq.length >= FONTAKVANTO) continue;
		if (kek === c2qPlosteq) c2qVem2 = hatsiq.length;
		if (kek >= c2qPlosteq && hatsiq.length - c2qVem2 >= FONTAKVANTO / 4) break;
		const i = k.id % n, j = (k.id - i) / n;
		const x = x0 + i * vepat6ni, z = z0 + j * vepat6ni;
		let troTsiike = false;
		for (const f of hatsiq) if (Math.hypot(f.x - x, f.z - z) < FONTADISTANCO) {
			troTsiike = true;
			break;
		}
		if (troTsiike) continue;
		hatsiq.push({
			x,
			z,
			las: FONTAFLUO
		});
	}
	const jaqoRuvaKozunu = 83 / 64 + subRuva(tk2ni, KANALOMONTARASEMO) % 2048 / 2048 * 64;
	planedoKrado = planedo ? {
		grandeco: n,
		l6da: hal6da,
		habs2,
		tsasaMasko,
		vem2
	} : null;
	return {
		ruva: tk2ni,
		l6da: l6daKrado,
		tsasaMasko,
		habs2,
		hapaga,
		hatsiq,
		jaqoRuvaKozunu,
		planedo,
		planedoKrado
	};
}
// kanta/nala/qox2n2k/qox2n2k-sef4.ts
function qox2n2kSef4(ptalu) {
	const TONA = ptalu.k6liqPal6 === "kvar" ? 2048 : 1536;
	const laqN2k = ptalu.ptaluPal6 * TONA;
	const t2q2X = TONA / 2;
	const t2q2Kaq = (ptalu.ptaluPal6 - .5) * TONA;
	return {
		TONA,
		laqN2k,
		t2q2X,
		t2q2Kaq,
		kaqK6h6: -t2q2Kaq,
		ka5asexazZ: laqN2k + 1536,
		kukc2qLaq: laqN2k + 768,
		K6LIQ: 512
	};
}
// kanta/nala/qox2n2k/kxawa.ts
const K2PATEREDIFERENCO = 256;
const K2PATERERANDO = 128;
function kf2Qox2n2k(ptalu) {
	const pal6 = ptalu.ptaluPal6;
	const haKekkozusai = [];
	if (pal6 === 1) {
		for (const [laq, raq] of [
			[0, 1],
			[0, -1],
			[-1, 0],
			[1, 0]
		]) haKekkozusai.push([
			laq,
			raq,
			"kasafeo"
		]);
		haKekkozusai.push([
			0,
			0,
			"qaman2"
		]);
		return haKekkozusai;
	}
	for (let raq = pal6; raq >= -pal6; raq--) for (let laq = -pal6; laq <= pal6; laq++) {
		if (laq === 0 && raq === 0) {
			haKekkozusai.push([
				0,
				0,
				"qaman2"
			]);
			continue;
		}
		if (enQox2n2k(pal6, laq, raq)) haKekkozusai.push([
			laq,
			raq,
			hunaqDeT2q2(Math.max(Math.abs(laq), Math.abs(raq)), laq, raq)
		]);
	}
	return haKekkozusai;
}
function enQox2n2k(pal6, laq, raq) {
	return Math.abs(laq) + Math.abs(raq) <= pal6 + 1;
}
function hunaqDeT2q2(h6kuni, laq, raq) {
	if (h6kuni === 0) return "qaman2";
	if (h6kuni === 1) return Math.abs(laq) === Math.abs(raq) ? "geqqa" : "kasafeo";
	if (h6kuni === 2) return Math.min(Math.abs(laq), Math.abs(raq)) === 0 ? "kawuk2" : "kap2";
	if (h6kuni === 3) {
		if (Math.abs(laq) + Math.abs(raq) === 5) return laq * raq > 0 === Math.abs(laq) > Math.abs(raq) ? "kasafeo" : "geqqa";
		return "kap2";
	}
	return Math.min(Math.abs(laq), Math.abs(raq)) === 0 ? "kawuk2" : "kap2";
}
function s2l2meTerePunkto(tere, raqa, kaq) {
	if (tere.enQoxa && !tere.enQoxa(raqa, kaq)) return false;
	if (tere.tsasa && tere.tsasa(raqa, kaq)) return false;
	return tere.l6da(raqa, kaq) >= tere.vem2(raqa, kaq) - 32;
}
function s2l2meDomaro(tere, cx, cz, duono) {
	const r = duono - 64;
	let kma = 1e400, kmaMaks = -1e400;
	for (const [ox, oz] of [
		[0, 0],
		[r, r],
		[r, -r],
		[-r, r],
		[-r, -r],
		[r, 0],
		[-r, 0],
		[0, r],
		[0, -r]
	]) {
		const raqa = cx + ox, kaq = cz + oz;
		if (!s2l2meTerePunkto(tere, raqa, kaq)) return false;
		const h = tere.l6da(raqa, kaq);
		if (h < kma) kma = h;
		if (h > kmaMaks) kmaMaks = h;
	}
	return kmaMaks - kma <= K2PATEREDIFERENCO;
}
function s2l2meK2paTere(ptalu, kanto, kaq, tere) {
	const { TONA, K6LIQ } = qox2n2kSef4(ptalu);
	const cx = kanto * TONA, cz = kaq * TONA;
	if (ptalu.k6liqPal6 === "kvar") {
		if (kanto === 0 && kaq === 0) {
			if (!s2l2meDomaro(tere, cx, cz, 320)) return false;
		} else for (const [sx, sz] of [
			[1, 1],
			[-1, 1],
			[-1, -1],
			[1, -1]
		]) if (!s2l2meDomaro(tere, cx + sx * K6LIQ, cz + sz * K6LIQ, 256)) return false;
	} else if (!s2l2meDomaro(tere, cx, cz, 256)) return false;
	const duono = TONA / 2;
	const rando = duono - K2PATERERANDO;
	const lar3o = 112;
	const paŝoj = Math.ceil(TONA / 128);
	for (let i = 0; i <= paŝoj; i++) {
		const t = -duono + TONA * i / paŝoj;
		for (const s of [-1, 1]) for (const w of [
			0,
			-112,
			lar3o
		]) {
			if (!s2l2meTerePunkto(tere, cx + t, cz + s * (duono + w))) return false;
			if (!s2l2meTerePunkto(tere, cx + s * (duono + w), cz + t)) return false;
			if (!s2l2meTerePunkto(tere, cx + t, cz + s * (rando + w))) return false;
			if (!s2l2meTerePunkto(tere, cx + s * (rando + w), cz + t)) return false;
		}
	}
	return true;
}
function s2l2meSekcioTere(tere, ax, az, bx, bz, duono) {
	const len = Math.hypot(bx - ax, bz - az);
	const paŝoj = Math.max(1, Math.ceil(len / 1 / 128));
	const nx = len > 1 / 512 ? -(bz - az) / len : 0;
	const nz = len > 1 / 512 ? (bx - ax) / len : 0;
	for (let i = 0; i <= paŝoj; i++) {
		const t = i / paŝoj;
		const raqa = ax + (bx - ax) * t, kaq = az + (bz - az) * t;
		if (!s2l2meTerePunkto(tere, raqa, kaq)) return false;
		if (duono > 0) {
			if (!s2l2meTerePunkto(tere, raqa + nx * duono, kaq + nz * duono)) return false;
			if (!s2l2meTerePunkto(tere, raqa - nx * duono, kaq - nz * duono)) return false;
		}
	}
	return true;
}
function sukf2qiQox2n2kK2pojn(ptalu, tere) {
	const cxar = kf2Qox2n2k(ptalu).filter(([kanto, kaq]) => s2l2meK2paTere(ptalu, kanto, kaq, tere));
	if (!cxar.some(([kanto, kaq]) => kanto === 0 && kaq === 0)) return [];
	const mapo = /* @__PURE__ */ new Map();
	for (const k2pa of cxar) mapo.set(k2pa[0] + "," + k2pa[1], k2pa);
	const vizititaj = /* @__PURE__ */ new Set(["0,0"]);
	const vico = [[0, 0]];
	const rezulto = [];
	for (let i = 0; i < vico.length; i++) {
		const [kanto, kaq] = vico[i];
		rezulto.push(mapo.get(kanto + "," + kaq));
		for (const [dk, dq] of [
			[1, 0],
			[-1, 0],
			[0, 1],
			[0, -1]
		]) {
			const nk = kanto + dk, nq = kaq + dq, sx = nk + "," + nq;
			if (vizititaj.has(sx) || !mapo.has(sx)) continue;
			vizititaj.add(sx);
			vico.push([nk, nq]);
		}
	}
	return rezulto;
}
function xafanitapuDeCelo(cx, cz) {
	const ax = Math.abs(cx), az = Math.abs(cz);
	if (ax === az) {
		if (cx > 0 && cz > 0) return 0;
		if (cx < 0 && cz > 0) return 1;
		if (cx < 0 && cz < 0) return 2;
		return 3;
	}
	if (az > ax) return cz > 0 ? 0 : 2;
	return cx > 0 ? 3 : 1;
}
function hunaqDeK6liq(kozui, cx, cz, ox, oz) {
	if (kozui === "qaman2") return kozui;
	if (kozui === "ka5asexaz") return "ka5asexaz";
	if (kozui === "kap2") return "kap2";
	const kozunuHahunaq = kozui === "kawuk2" ? [
		"kap2",
		"kawuk2",
		"kasafeo",
		"kawuk2"
	] : [
		"kasafeo",
		"geqqa",
		"kasafeo",
		"geqqa"
	];
	const xafanitapu = xafanitapuDeCelo(cx, cz);
	return kozunuHahunaq[((ox > 0 ? oz > 0 ? 0 : 3 : oz > 0 ? 1 : 2) - xafanitapu + 4) % 4];
}
// kanta/nala/qox2n2k/teru.ts
function k2reiHatik(haKekkozusai, hateru) {
	if (!hateru) return;
	for (const [ca3aq, hunaq] of hateru) {
		const k2pa = ca3aq.split(",");
		if (k2pa.length !== 2) continue;
		const [kanto, kaq] = k2pa.map(Number);
		const saxeni = haKekkozusai.findIndex(([lc, lr]) => lc === kanto && lr === kaq);
		if (saxeni >= 0) haKekkozusai[saxeni] = [
			kanto,
			kaq,
			hunaq
		];
		else haKekkozusai.push([
			kanto,
			kaq,
			hunaq
		]);
	}
}
// kanta/nala/qox2n2k/s2t2bakano.ts
function skaniK6h6nCaxlefkakai(caxlefkakaiX, caxlefkakaiZ, TONA, ofsX, ofsZ, plosteq, hasCellJe) {
	const k2paX = (raqa) => [Math.round((raqa - ofsX) / TONA - .5), Math.round((raqa - ofsX) / TONA + .5)];
	const k2paZ = (raqa) => [Math.round((raqa - ofsZ) / TONA - .5), Math.round((raqa - ofsZ) / TONA + .5)];
	const unuLinio = (konstanto, skanatoj, k2paKonstanta, k2paSkanata, konstantaZ, ofsKonstanta, ofsSkanata) => {
		const [p1, p2] = k2paKonstanta(konstanto);
		const intersekcantoj = [];
		for (const k2pa of skanatoj) {
			const [q1, q2] = k2paSkanata(k2pa);
			if (konstantaZ ? hasCellJe(q1, p1) || hasCellJe(q1, p2) || hasCellJe(q2, p1) || hasCellJe(q2, p2) : hasCellJe(p1, q1) || hasCellJe(p1, q2) || hasCellJe(p2, q1) || hasCellJe(p2, q2)) intersekcantoj.push(k2pa);
		}
		if (intersekcantoj.length < 2) return null;
		const pts = [...intersekcantoj].sort((k2feA, k2feB) => k2feA - k2feB);
		if (plosteq === null) return pts;
		let xaqadi = -1, z2hak = -1;
		for (let saxeni = 0; saxeni < pts.length - 1; saxeni++) if (Math.abs((pts[saxeni] + pts[saxeni + 1]) / 2 - ofsSkanata) + Math.abs(konstanto - ofsKonstanta) <= plosteq) {
			if (xaqadi < 0) xaqadi = saxeni;
			z2hak = saxeni;
		}
		if (xaqadi < 0) return null;
		return pts.slice(xaqadi, z2hak + 2);
	};
	const EW = /* @__PURE__ */ new Map();
	for (const roadZ of caxlefkakaiZ) {
		const hakamekai = unuLinio(roadZ, caxlefkakaiX, k2paZ, k2paX, true, ofsZ, ofsX);
		if (hakamekai) EW.set(roadZ, hakamekai);
	}
	const NS = /* @__PURE__ */ new Map();
	for (const roadX of caxlefkakaiX) {
		const hakamekai = unuLinio(roadX, caxlefkakaiZ, k2paX, k2paZ, false, ofsX, ofsZ);
		if (hakamekai) NS.set(roadX, hakamekai);
	}
	return {
		EW,
		NS
	};
}
// kanta/nala/qox2n2k/b6vakanta.ts
function kf2Qox2n2kB6vakanta(ptalu, hateru, tlunakHak6liq, tere) {
	const { TONA, laqN2k, t2q2X, t2q2Kaq, kaqK6h6, ka5asexazZ, kukc2qLaq, K6LIQ } = qox2n2kSef4(ptalu);
	const pal6 = ptalu.ptaluPal6;
	let haKekkozusai = kf2Qox2n2k(ptalu);
	if (tere) haKekkozusai = sukf2qiQox2n2kK2pojn(ptalu, tere);
	k2reiHatik(haKekkozusai, hateru);
	const paq = [];
	const tlunakani = (raqa, kaq, rot, hunaq, c2w2q, kuk, nek2resai = false, c2k = false) => {
		paq.push({
			x: raqa,
			z: kaq,
			rot,
			hunaq,
			cx: Math.round(raqa / TONA),
			cz: Math.round(kaq / TONA),
			c2w2q,
			kuk,
			nek2resai,
			c2k
		});
	};
	for (const [col, row, hunaq] of haKekkozusai) {
		const cx = col * TONA, cz = row * TONA;
		if (col === 0 && row === 0) {
			if (ptalu.k6liqPal6 === "kvar") tlunakani(0, 0, 0, "qaman2", "sost2", true);
			else tlunakani(0, 0, 0, hunaq, "sost2", false);
			continue;
		}
		if (ptalu.k6liqPal6 === "kvar") {
			const suboj = [
				[
					K6LIQ,
					K6LIQ,
					0,
					"NE"
				],
				[
					-K6LIQ,
					K6LIQ,
					-Math.PI / 2,
					"NW"
				],
				[
					-K6LIQ,
					-K6LIQ,
					Math.PI,
					"SW"
				],
				[
					K6LIQ,
					-K6LIQ,
					Math.PI / 2,
					"SE"
				]
			];
			for (const [blx, blz, rot, c2w2q] of suboj) {
				const subHunaq = hateru?.get(`${col},${row},${c2w2q}`);
				tlunakani(cx + blx, cz + blz, rot, subHunaq ?? hunaqDeK6liq(hunaq, col, row, blx, blz), c2w2q, false);
			}
		} else tlunakani(cx, cz, 0, hunaq, "sost2", false);
	}
	if (ptalu.k6liqPal6 === "vakox2qita") for (const kak of paq) {
		if (kak.kuk || kak.nek2resai || kak.x === 0 && kak.z === 0) continue;
		if (Math.abs(kak.x) > Math.abs(kak.z)) kak.rot = kak.x > 0 ? -Math.PI / 2 : Math.PI / 2;
		else kak.rot = kak.z > 0 ? Math.PI : 0;
	}
	for (const kak of tlunakHak6liq ?? []) tlunakani(kak.x, kak.z, kak.rot ?? 0, kak.hunaq, kak.c2w2q ?? "sost2", !!kak.kuk, true, !!kak.c2k);
	for (const kak of tlunakHak6liq ?? []) {
		if (!kak.c2k) continue;
		const kanto = Math.round(kak.x / TONA), kaq = Math.round(kak.z / TONA);
		if (!haKekkozusai.some(([lc, lr]) => lc === kanto && lr === kaq)) haKekkozusai.push([
			kanto,
			kaq,
			"qaman2"
		]);
	}
	const hak6h6 = [];
	const colSet = /* @__PURE__ */ new Set(), rowSet = /* @__PURE__ */ new Set();
	for (const [kanto, kaq, hunaq] of haKekkozusai) if (hunaq !== null) {
		colSet.add(kanto);
		rowSet.add(kaq);
	}
	const KOLOJ = [...colSet].sort((a, kak) => a - kak);
	const HAVESEFESTAF = [...rowSet].sort((a, kak) => a - kak);
	const RETOX = [];
	for (let ci = 0; ci < KOLOJ.length - 1; ci++) if (KOLOJ[ci + 1] - KOLOJ[ci] === 1) RETOX.push((KOLOJ[ci] + KOLOJ[ci + 1]) / 2 * TONA);
	const RETOZ = [];
	for (let ri = 0; ri < HAVESEFESTAF.length - 1; ri++) if (HAVESEFESTAF[ri + 1] - HAVESEFESTAF[ri] === 1) RETOZ.push((HAVESEFESTAF[ri] + HAVESEFESTAF[ri + 1]) / 2 * TONA);
	if (ptalu.k6liqPal6 === "kvar") {
		const surok = (pal6 + .5) * TONA;
		RETOX.push(surok, -surok);
		RETOZ.push(surok, -surok);
	}
	const hasCellJe = (kanto, kaq) => haKekkozusai.some(([lc, lr, lt]) => lc === kanto && lr === kaq && lt !== null);
	const { EW, NS } = skaniK6h6nCaxlefkakai(RETOX, RETOZ, TONA, 0, 0, ptalu.k6liqPal6 === "vakox2qita" ? (pal6 + 1) * TONA : null, hasCellJe);
	const NSekstentoj = /* @__PURE__ */ new Map();
	const EWekstentoj = /* @__PURE__ */ new Map();
	for (const [roadZ, hakamekai] of EW) {
		EWekstentoj.set(roadZ, [hakamekai[0], hakamekai[hakamekai.length - 1]]);
		for (let saxeni = 0; saxeni < hakamekai.length - 1; saxeni++) {
			const x1 = hakamekai[saxeni], x2 = hakamekai[saxeni + 1];
			const dl = Math.abs(x2 - x1);
			if (dl > 8 && dl <= TONA + 8) hak6h6.push({
				kanto: "EW",
				haxekuxa: roadZ,
				l6: x1,
				sai: x2
			});
		}
	}
	for (const [roadX, hakamekai] of NS) {
		NSekstentoj.set(roadX, [hakamekai[0], hakamekai[hakamekai.length - 1]]);
		for (let saxeni = 0; saxeni < hakamekai.length - 1; saxeni++) {
			const z1 = hakamekai[saxeni], z2 = hakamekai[saxeni + 1];
			const dl = Math.abs(z2 - z1);
			if (dl > 8 && dl <= TONA + 8) hak6h6.push({
				kanto: "NS",
				haxekuxa: roadX,
				l6: z1,
				sai: z2
			});
		}
	}
	if (tere) for (let saxeni = hak6h6.length - 1; saxeni >= 0; saxeni--) {
		const seg = hak6h6[saxeni];
		if (!(seg.kanto === "EW" ? s2l2meSekcioTere(tere, seg.l6, seg.haxekuxa, seg.sai, seg.haxekuxa, 112) : s2l2meSekcioTere(tere, seg.haxekuxa, seg.l6, seg.haxekuxa, seg.sai, 112))) hak6h6.splice(saxeni, 1);
	}
	const hahufwuk2 = [];
	if (ptalu.hahufwuk2 !== false) {
		const LAMPADEDUPO = 128;
		const tlunakLampon = (raqa, kaq) => {
			for (const hxeuxfo of hahufwuk2) if (Math.hypot(hxeuxfo.x - raqa, hxeuxfo.z - kaq) < LAMPADEDUPO) return;
			hahufwuk2.push({
				x: raqa,
				z: kaq
			});
		};
		const krucaKvaropo = 4;
		const krucaKvaropoOfsetoj = [
			[-4, -4],
			[krucaKvaropo, -4],
			[-4, krucaKvaropo],
			[krucaKvaropo, krucaKvaropo]
		];
		for (const kakNS of hak6h6) {
			if (kakNS.kanto !== "NS") continue;
			for (const kakEW of hak6h6) {
				if (kakEW.kanto !== "EW") continue;
				if (kakEW.haxekuxa <= kakNS.l6 + 8 || kakEW.haxekuxa >= kakNS.sai - 8) continue;
				if (kakNS.haxekuxa <= kakEW.l6 + 8 || kakNS.haxekuxa >= kakEW.sai - 8) continue;
				for (const [dx, dz] of krucaKvaropoOfsetoj) tlunakLampon(kakNS.haxekuxa + dx, kakEW.haxekuxa + dz);
			}
		}
	}
	const hatohtanu = [];
	if (ptalu.k6liqPal6 === "vakox2qita") {
		const ekst = NSekstentoj.get(t2q2X);
		if (ekst) ekst[0] = Math.min(ekst[0], -5632);
	}
	for (let saxeni = 0; saxeni < paq.length; saxeni++) {
		const raqa = paq[saxeni];
		if (raqa.nek2resai && !raqa.c2k) continue;
		if (raqa.x === 0 && raqa.z === 0) continue;
		const rot = raqa.rot || 0;
		const p2somaniD = 256;
		const kevOffset = 352;
		const kevX = raqa.x + Math.sin(rot) * kevOffset;
		const kevZ = raqa.z + Math.cos(rot) * kevOffset;
		const tohtanuX = raqa.x + Math.sin(rot) * p2somaniD;
		const tohtanuZ = raqa.z + Math.cos(rot) * p2somaniD;
		const fX = Math.sin(rot), fZ = Math.cos(rot);
		const p2somaniL = 56;
		let celX = 0, celZ = 0, celita = false;
		if (Math.abs(fX) > Math.abs(fZ)) {
			const kaatse = fX > 0 ? 1 : -1;
			celX = kaatse > 0 ? Math.max(...RETOX) : Math.min(...RETOX);
			for (const rx of RETOX) {
				if (kaatse > 0 && rx > kevX && rx < celX) celX = rx;
				if (kaatse < 0 && rx < kevX && rx > celX) celX = rx;
			}
			if (kaatse > 0 && celX <= tohtanuX || kaatse < 0 && celX >= tohtanuX) continue;
			const ekstX = NSekstentoj.get(celX);
			if (!ekstX || tohtanuZ < ekstX[0] - p2somaniL || tohtanuZ > ekstX[1] + p2somaniL) continue;
			celZ = tohtanuZ;
			celita = true;
		} else {
			const kaatse = fZ > 0 ? 1 : -1;
			celZ = kaatse > 0 ? Math.max(...RETOZ) : Math.min(...RETOZ);
			for (const rz of RETOZ) {
				if (kaatse > 0 && rz > kevZ && rz < celZ) celZ = rz;
				if (kaatse < 0 && rz < kevZ && rz > celZ) celZ = rz;
			}
			if (kaatse > 0 && celZ <= tohtanuZ || kaatse < 0 && celZ >= tohtanuZ) continue;
			const ekstZ = EWekstentoj.get(celZ);
			if (!ekstZ || tohtanuX < ekstZ[0] - p2somaniL || tohtanuX > ekstZ[1] + p2somaniL) continue;
			celX = tohtanuX;
			celita = true;
		}
		const celoX = celX - fX * p2somaniL;
		const celoZ = celZ - fZ * p2somaniL;
		if (celita && Math.hypot(tohtanuX - celoX, tohtanuZ - celoZ) > 32) hatohtanu.push({
			l6: [tohtanuX, tohtanuZ],
			sai: [celoX, celoZ],
			paq: saxeni
		});
	}
	return {
		ptalu,
		haKekkozusai,
		TONA,
		laqN2k,
		t2q2X,
		t2q2Kaq,
		kaqK6h6,
		ka5asexazZ,
		kukc2qLaq,
		paq,
		hak6h6,
		hatohtanu,
		spurXoj: RETOX,
		spurZoj: RETOZ,
		caxlefkakaiX: RETOX,
		caxlefkakaiZ: RETOZ,
		hahufwuk2
	};
}
// kanta/nala/1asa-vek2fe.ts
const SIRAQX = new Int8Array([
	-1,
	0,
	1,
	-1,
	1,
	-1,
	0,
	1
]);
const SIRAQZ = new Int8Array([
	-1,
	-1,
	-1,
	0,
	0,
	1,
	1,
	1
]);
const SIRAQPAL6 = 8;
const M2M2 = 4;
const QOXUPUF2 = 24;
function vek2feTsasa(pal6, vepat6ni, tsiq, l6da, enQoxa, hatsiq, hatk2ni, haku1o) {
	const pal6K2pa = pal6 * pal6;
	const x0 = tsiq[0], z0 = tsiq[1];
	const vem2 = haku1o.vem2;
	const jufuPuf2 = haku1o.jufuPuf2 ?? 48;
	const lasP6zuk = haku1o.lasP6zuk ?? 8;
	const m2m2Jufu = haku1o.m2m2Jufu ?? 2;
	const l6daHavem2 = new Float32Array(pal6K2pa);
	const c2h2Nala = new Uint8Array(pal6K2pa);
	const pukaz = new Uint8Array(pal6K2pa);
	for (let kaq = 0; kaq < pal6; kaq++) {
		const N2kZ = z0 + kaq * vepat6ni;
		for (let raqa = 0; raqa < pal6; raqa++) {
			const saxeni = kaq * pal6 + raqa;
			l6daHavem2[saxeni] = l6da(x0 + raqa * vepat6ni, N2kZ);
			c2h2Nala[saxeni] = enQoxa(x0 + raqa * vepat6ni, N2kZ) ? 1 : 0;
		}
	}
	for (let kaq = 0; kaq < pal6; kaq++) for (let raqa = 0; raqa < pal6; raqa++) {
		const saxeni = kaq * pal6 + raqa;
		if (!c2h2Nala[saxeni]) continue;
		for (let siraqK2fe = 0; siraqK2fe < SIRAQPAL6; siraqK2fe++) {
			const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
			if (raqaSiraq < 0 || kaqSiraq < 0 || raqaSiraq >= pal6 || kaqSiraq >= pal6) {
				pukaz[saxeni] = 1;
				break;
			}
			if (!c2h2Nala[kaqSiraq * pal6 + raqaSiraq]) {
				pukaz[saxeni] = 1;
				break;
			}
		}
	}
	const havesukani = new Float32Array(pal6K2pa).fill(1e400);
	const ca1ara = new Int32Array(pal6K2pa).fill(-1);
	{
		const kom2 = new Kom2(pal6K2pa);
		for (let saxeni = 0; saxeni < pal6K2pa; saxeni++) if (c2h2Nala[saxeni] && pukaz[saxeni]) {
			havesukani[saxeni] = l6daHavem2[saxeni];
			kom2.tlunakani(l6daHavem2[saxeni], saxeni);
		}
		let cak2fe = 0;
		while (kom2.sahakani > 0) {
			kom2.bok();
			const l6daNun = kom2.skek2, saxeni = kom2.vecax2lani;
			if (ca1ara[saxeni] >= 0) continue;
			ca1ara[saxeni] = cak2fe++;
			const raqa = saxeni % pal6, kaq = (saxeni - raqa) / pal6;
			for (let siraqK2fe = 0; siraqK2fe < SIRAQPAL6; siraqK2fe++) {
				const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
				if (raqaSiraq < 0 || kaqSiraq < 0 || raqaSiraq >= pal6 || kaqSiraq >= pal6) continue;
				const siraqSaxeni = kaqSiraq * pal6 + raqaSiraq;
				if (!c2h2Nala[siraqSaxeni] || ca1ara[siraqSaxeni] >= 0) continue;
				const sef4 = Math.max(l6daHavem2[siraqSaxeni], l6daNun);
				if (sef4 < havesukani[siraqSaxeni]) {
					havesukani[siraqSaxeni] = sef4;
					kom2.tlunakani(sef4, siraqSaxeni);
				}
			}
		}
	}
	const k6liqani = new Uint8Array(pal6K2pa);
	const havem2 = new Float32Array(pal6K2pa).fill(NaN);
	const hah6k6 = new Float32Array(pal6K2pa);
	const las = new Float32Array(pal6K2pa);
	const qar6xe = new Uint8Array(pal6K2pa);
	const tsofLas = haku1o.tsofLas === true;
	const t2baK2pa = new Uint8Array(pal6K2pa);
	const qoxuX2pa = new Int32Array(pal6K2pa);
	const qoxuM2X2pa = new Int32Array(pal6K2pa < 64 ? 64 : pal6K2pa);
	const qoxuM2T2ba = new Uint8Array(pal6K2pa);
	let hat6lima = 0;
	const tsiqjHak2pa = [];
	for (const tsiq of hatsiq) {
		const fi = Math.round((tsiq.x - x0) / vepat6ni);
		const fj = Math.round((tsiq.z - z0) / vepat6ni);
		if (fi < 0 || fj < 0 || fi >= pal6 || fj >= pal6) continue;
		const saxeniK2pa = fj * pal6 + fi;
		if (!c2h2Nala[saxeniK2pa]) continue;
		const kukLas = Math.max(0, tsiq.las);
		if (kukLas > 0) tsiqjHak2pa.push(saxeniK2pa);
		let saxeni = saxeniK2pa;
		let tsel2sai = 0;
		if (tsofLas) t2baK2pa.fill(0);
		while (kukLas > 0 && tsel2sai++ < pal6K2pa && saxeni >= 0) {
			if (pukaz[saxeni]) break;
			if (tsofLas) t2baK2pa[saxeni] = 1;
			if (tsofLas && l6daHavem2[saxeni] >= vem2 && havesukani[saxeni] > l6daHavem2[saxeni] + M2M2) s2tasQoxunM2M2(l6daHavem2, k6liqani, havem2, c2h2Nala, pal6, saxeni, havesukani[saxeni], qoxuM2X2pa, qoxuM2T2ba);
			las[saxeni] += kukLas;
			if (!k6liqani[saxeni]) qar6xe[saxeni] = 1;
			const raqa = saxeni % pal6, kaq = (saxeni - raqa) / pal6;
			let psazaiSiraq = -1, psazaiL6da = l6daHavem2[saxeni];
			let kmaCa1ara = -1, kmaCa1araOrdo = ca1ara[saxeni];
			let kmaPsazai = -1, kmaPsazaiVesuk = 1e400, kmaPsazaiOrdo = 1e400;
			for (let siraqK2fe = 0; siraqK2fe < SIRAQPAL6; siraqK2fe++) {
				const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
				if (raqaSiraq < 0 || kaqSiraq < 0 || raqaSiraq >= pal6 || kaqSiraq >= pal6) continue;
				const siraqSaxeni = kaqSiraq * pal6 + raqaSiraq;
				if (!c2h2Nala[siraqSaxeni]) continue;
				if (tsofLas) {
					if (t2baK2pa[siraqSaxeni]) continue;
					if (havesukani[siraqSaxeni] < kmaPsazaiVesuk || havesukani[siraqSaxeni] === kmaPsazaiVesuk && ca1ara[siraqSaxeni] < kmaPsazaiOrdo) {
						kmaPsazaiVesuk = havesukani[siraqSaxeni];
						kmaPsazaiOrdo = ca1ara[siraqSaxeni];
						kmaPsazai = siraqSaxeni;
					}
					continue;
				}
				if (l6daHavem2[siraqSaxeni] < psazaiL6da - M2M2) {
					psazaiL6da = l6daHavem2[siraqSaxeni];
					psazaiSiraq = siraqSaxeni;
				}
				if (ca1ara[siraqSaxeni] >= 0 && ca1ara[siraqSaxeni] < kmaCa1araOrdo) {
					kmaCa1araOrdo = ca1ara[siraqSaxeni];
					kmaCa1ara = siraqSaxeni;
				}
			}
			if (tsofLas) psazaiSiraq = kmaPsazai;
			if (psazaiSiraq < 0) {
				if (!tsofLas) {
					if (havesukani[saxeni] > l6daHavem2[saxeni] + M2M2) {
						s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, pal6, saxeni, havesukani[saxeni], qoxuX2pa);
						qar6xe[saxeni] = 0;
					}
					psazaiSiraq = kmaCa1ara;
				}
				if (psazaiSiraq < 0) {
					if (!tsofLas && !k6liqani[saxeni]) {
						hat6lima++;
						s2tasTernon(l6daHavem2, k6liqani, havem2, c2h2Nala, pal6, saxeni, vem2);
						qar6xe[saxeni] = 0;
					}
					break;
				}
			}
			if (l6daHavem2[psazaiSiraq] < vem2) {
				s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, pal6, psazaiSiraq, vem2, qoxuX2pa);
				break;
			}
			saxeni = psazaiSiraq;
		}
	}
	for (let saxeni = 0; saxeni < pal6K2pa; saxeni++) {
		if (!qar6xe[saxeni] || k6liqani[saxeni] || l6daHavem2[saxeni] < vem2) continue;
		const jufu0 = jufuPuf2 * (1 - Math.exp(-las[saxeni] / lasP6zuk));
		const jufu = Math.min(jufu0, Math.max(0, l6daHavem2[saxeni] - vem2));
		if (jufu < m2m2Jufu) continue;
		hah6k6[saxeni] = jufu;
		const soza = l6daHavem2[saxeni] - jufu * .25;
		havem2[saxeni] = soza;
		k6liqani[saxeni] = 1;
		const sefini = jufu / jufuPuf2;
		const raqa = saxeni % pal6, kaq = (saxeni - raqa) / pal6;
		for (let siraqK2fe = 0; siraqK2fe < SIRAQPAL6; siraqK2fe++) {
			const di = SIRAQX[siraqK2fe], dj = SIRAQZ[siraqK2fe];
			const raqaSiraq = raqa + di, kaqSiraq = kaq + dj;
			if (raqaSiraq < 0 || kaqSiraq < 0 || raqaSiraq >= pal6 || kaqSiraq >= pal6) continue;
			const siraqSaxeni = kaqSiraq * pal6 + raqaSiraq;
			if (!c2h2Nala[siraqSaxeni] || !qar6xe[siraqSaxeni] || k6liqani[siraqSaxeni] || l6daHavem2[siraqSaxeni] < vem2) continue;
			const cataPal6 = jufu * (di === 0 || dj === 0 ? .5 : 1 / 16) * sefini;
			if (l6daHavem2[siraqSaxeni] - cataPal6 >= soza) continue;
			if (cataPal6 > hah6k6[siraqSaxeni]) hah6k6[siraqSaxeni] = cataPal6;
			if (Number.isNaN(havem2[siraqSaxeni]) || havem2[siraqSaxeni] > soza) havem2[siraqSaxeni] = soza;
			k6liqani[siraqSaxeni] = 1;
		}
	}
	for (let saxeni = 0; saxeni < pal6K2pa; saxeni++) {
		if (!k6liqani[saxeni] || hah6k6[saxeni] <= 0 || !qar6xe[saxeni]) continue;
		const m2m2 = l6daHavem2[saxeni] - hah6k6[saxeni] + m2m2Jufu * .75;
		if (havem2[saxeni] < m2m2) havem2[saxeni] = m2m2;
	}
	if (hatk2ni) {
		for (let saxeni = 0; saxeni < pal6K2pa; saxeni++) if (hatk2ni[saxeni] && c2h2Nala[saxeni] && l6daHavem2[saxeni] < vem2) s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, pal6, saxeni, vem2, qoxuX2pa);
	}
	for (const saxeni of tsiqjHak2pa) if (l6daHavem2[saxeni] < vem2) s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, pal6, saxeni, vem2, qoxuX2pa);
	if (tsofLas) {
		for (let saxeni = 0; saxeni < pal6K2pa; saxeni++) if (!k6liqani[saxeni]) havem2[saxeni] = l6daHavem2[saxeni] - 16;
	}
	let hatsasa = 0, haqar6xe = 0;
	for (let saxeni = 0; saxeni < pal6K2pa; saxeni++) if (k6liqani[saxeni]) {
		hatsasa++;
		if (hah6k6[saxeni] > 0) haqar6xe++;
	}
	return {
		k6liqani,
		havem2,
		hah6k6,
		havesukani,
		vop2kekai: {
			hatsiq: hatsiq.length,
			haqar6xe,
			hatsasa,
			hat6lima
		}
	};
}
function s2tasQoxun(l6daHavem2, k6liqani, havem2, c2h2Nala, n, saxeni, vem2, x2pa) {
	if (l6daHavem2[saxeni] >= vem2) return;
	if (k6liqani[saxeni] && havem2[saxeni] === vem2) return;
	let teruni = 0, nar2sa = 0;
	x2pa[nar2sa++] = saxeni;
	k6liqani[saxeni] = 1;
	havem2[saxeni] = vem2;
	while (teruni < nar2sa) {
		const saxeni = x2pa[teruni++];
		const raqa = saxeni % n, kaq = (saxeni - raqa) / n;
		for (let siraqK2fe = 0; siraqK2fe < SIRAQPAL6; siraqK2fe++) {
			const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
			if (raqaSiraq < 0 || kaqSiraq < 0 || raqaSiraq >= n || kaqSiraq >= n) continue;
			const siraqSaxeni = kaqSiraq * n + raqaSiraq;
			if (k6liqani[siraqSaxeni] || !c2h2Nala[siraqSaxeni] || l6daHavem2[siraqSaxeni] >= vem2) continue;
			k6liqani[siraqSaxeni] = 1;
			havem2[siraqSaxeni] = vem2;
			x2pa[nar2sa++] = siraqSaxeni;
		}
	}
}
function s2tasQoxunM2M2(l6daHavem2, k6liqani, havem2, c2h2Nala, n, saxeni, vem2, x2pa, kix2) {
	if (l6daHavem2[saxeni] >= vem2 || k6liqani[saxeni]) return false;
	let nar2sa = 0;
	x2pa[nar2sa++] = saxeni;
	kix2[saxeni] = 1;
	let troGpukaz = false;
	for (let teruni = 0; teruni < nar2sa; teruni++) {
		if (nar2sa >= QOXUPUF2) {
			troGpukaz = true;
			break;
		}
		const saxeni = x2pa[teruni];
		const raqa = saxeni % n, kaq = (saxeni - raqa) / n;
		for (let siraqK2fe = 0; siraqK2fe < SIRAQPAL6; siraqK2fe++) {
			const raqaSiraq = raqa + SIRAQX[siraqK2fe], kaqSiraq = kaq + SIRAQZ[siraqK2fe];
			if (raqaSiraq < 0 || kaqSiraq < 0 || raqaSiraq >= n || kaqSiraq >= n) continue;
			const siraqSaxeni = kaqSiraq * n + raqaSiraq;
			if (kix2[siraqSaxeni] || k6liqani[siraqSaxeni] || !c2h2Nala[siraqSaxeni] || l6daHavem2[siraqSaxeni] >= vem2) continue;
			kix2[siraqSaxeni] = 1;
			x2pa[nar2sa++] = siraqSaxeni;
		}
	}
	for (let siraqK2fe = 0; siraqK2fe < nar2sa; siraqK2fe++) kix2[x2pa[siraqK2fe]] = 0;
	if (troGpukaz) return false;
	for (let siraqK2fe = 0; siraqK2fe < nar2sa; siraqK2fe++) {
		const saxeni = x2pa[siraqK2fe];
		k6liqani[saxeni] = 1;
		havem2[saxeni] = vem2;
	}
	return true;
}
function s2tasTernon(l6daHavem2, k6liqani, havem2, c2h2Nala, n, saxeni, vem2) {
	const soza = Math.max(l6daHavem2[saxeni] + 8, vem2);
	const i0 = saxeni % n, j0 = (saxeni - i0) / n;
	for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
		const raqaSiraq = i0 + di, kaqSiraq = j0 + dj;
		if (raqaSiraq < 0 || kaqSiraq < 0 || raqaSiraq >= n || kaqSiraq >= n) continue;
		const siraqSaxeni = kaqSiraq * n + raqaSiraq;
		if (!c2h2Nala[siraqSaxeni] || l6daHavem2[siraqSaxeni] > soza) continue;
		k6liqani[siraqSaxeni] = 1;
		havem2[siraqSaxeni] = soza;
	}
}
function px01oX2pa2(qox2n2k, n, vepat6ni, tsiq, raqa, kaq) {
	const fx = (raqa - tsiq[0]) / vepat6ni, fz = (kaq - tsiq[1]) / vepat6ni;
	const i0 = Math.floor(fx), j0 = Math.floor(fz);
	if (i0 < 0 || j0 < 0 || i0 + 1 >= n || j0 + 1 >= n) return 0;
	const raqaVap6zukani = fx - i0, kaqVap6zukani = fz - j0;
	const k2feA = qox2n2k[j0 * n + i0], k2feB = qox2n2k[j0 * n + i0 + 1];
	const saxeni = qox2n2k[(j0 + 1) * n + i0], k2feD = qox2n2k[(j0 + 1) * n + i0 + 1];
	return k2feA * (1 - raqaVap6zukani) * (1 - kaqVap6zukani) + k2feB * raqaVap6zukani * (1 - kaqVap6zukani) + saxeni * (1 - raqaVap6zukani) * kaqVap6zukani + k2feD * raqaVap6zukani * kaqVap6zukani;
}
function px01oBikuba(qox2n2k, n, vepat6ni, tsiq, raqa, kaq) {
	const fx = (raqa - tsiq[0]) / vepat6ni, fz = (kaq - tsiq[1]) / vepat6ni;
	return Math.max(0, bikubaPx01o(qox2n2k, n, fx, fz));
}
function tsasaJe(tseuni, n, vepat6ni, tsiq, raqa, kaq) {
	return px01oX2pa2(tseuni.k6liqani, n, vepat6ni, tsiq, raqa, kaq) >= .5;
}
function vem2Je(tseuni, n, vepat6ni, tsiq, raqa, kaq, r = 1) {
	const fx = (raqa - tsiq[0]) / vepat6ni, fz = (kaq - tsiq[1]) / vepat6ni;
	const i0 = Math.floor(fx), j0 = Math.floor(fz);
	const raqaVap6zukani = fx - i0, kaqVap6zukani = fz - j0;
	let tlunakani = 0, s2karanu = 0;
	for (let k2feK2pa = 0; k2feK2pa < 4; k2feK2pa++) {
		const raqa = i0 + (k2feK2pa & 1), kaq = j0 + (k2feK2pa >> 1);
		if (raqa < 0 || kaq < 0 || raqa >= n || kaq >= n) continue;
		const vem2 = tseuni.havem2[kaq * n + raqa];
		if (Number.isNaN(vem2)) continue;
		const vap6zukani = (k2feK2pa & 1 ? raqaVap6zukani : 1 - raqaVap6zukani) * (k2feK2pa >> 1 ? kaqVap6zukani : 1 - kaqVap6zukani);
		tlunakani += vem2 * vap6zukani;
		s2karanu += vap6zukani;
	}
	if (s2karanu > 0) return tlunakani / s2karanu;
	return vem2Tsiike(tseuni, n, vepat6ni, tsiq, raqa, kaq, r);
}
function vem2Tsiike(tseuni, n, vepat6ni, tsiq, raqa, kaq, r = 1) {
	const ic = Math.round((raqa - tsiq[0]) / vepat6ni);
	const jc = Math.round((kaq - tsiq[1]) / vepat6ni);
	for (let c2q = 0; c2q <= r; c2q++) for (let dj = -c2q; dj <= c2q; dj++) for (let di = -c2q; di <= c2q; di++) {
		if (c2q > 0 && Math.abs(di) !== c2q && Math.abs(dj) !== c2q) continue;
		const raqa = ic + di, kaq = jc + dj;
		if (raqa < 0 || kaq < 0 || raqa >= n || kaq >= n) continue;
		const vem2 = tseuni.havem2[kaq * n + raqa];
		if (!Number.isNaN(vem2)) return vem2;
	}
	return NaN;
}
var Kom2 = class {
	hatskek2;
	havecax2lani;
	sahakani = 0;
	skek2 = 0;
	vecax2lani = 0;
	constructor(vanekalani) {
		this.hatskek2 = new Float32Array(vanekalani + 1);
		this.havecax2lani = new Int32Array(vanekalani + 1);
	}
	tlunakani(skek2, vecax2lani) {
		let saxeni = this.sahakani++;
		this.hatskek2[saxeni] = skek2;
		this.havecax2lani[saxeni] = vecax2lani;
		while (saxeni > 0) {
			const paq = saxeni - 1 >> 1;
			if (this.hatskek2[paq] <= this.hatskek2[saxeni]) break;
			this.vasaka(paq, saxeni);
			saxeni = paq;
		}
	}
	bok() {
		const skek2 = this.hatskek2[0], vecax2lani = this.havecax2lani[0];
		this.sahakani--;
		if (this.sahakani > 0) {
			this.hatskek2[0] = this.hatskek2[this.sahakani];
			this.havecax2lani[0] = this.havecax2lani[this.sahakani];
			let paq = 0;
			for (;;) {
				const kakK2pa = 2 * paq + 1, r = kakK2pa + 1;
				let kma = paq;
				if (kakK2pa < this.sahakani && this.hatskek2[kakK2pa] < this.hatskek2[kma]) kma = kakK2pa;
				if (r < this.sahakani && this.hatskek2[r] < this.hatskek2[kma]) kma = r;
				if (kma === paq) break;
				this.vasaka(paq, kma);
				paq = kma;
			}
		}
		this.skek2 = skek2;
		this.vecax2lani = vecax2lani;
	}
	vasaka(k2feA, k2feB) {
		const kaqVap6zukani = this.hatskek2[k2feA];
		this.hatskek2[k2feA] = this.hatskek2[k2feB];
		this.hatskek2[k2feB] = kaqVap6zukani;
		const raqa = this.havecax2lani[k2feA];
		this.havecax2lani[k2feA] = this.havecax2lani[k2feB];
		this.havecax2lani[k2feB] = raqa;
	}
};
// kanta/nala/kekk612sai.ts
const K6SIZAFRAQA = 1;
const K6SIZAFHAKAXTE = 2;
const K6SIZAFKROMPO = 3;
const K6SIZAFORNAMO = 4;
const VAPAT6H6KUNI = 2048;
const CATU5EKPLOTEQ = 16384;
const K2W2KPUKAZ = 4096;
const PUKAZH6KUNI = 10240;
const K2W2KL6DA = 640;
const TSEL2SAIJUFU = 384;
const VEM2PLOTEQ = 1088;
const QAKAJ2H6KUNISAXE = 4096;
const QAKAJ2H6KUNITLAKAK = 28672;
const QAKAJ2H6KUNIPUKAZ = 8192;
const QAKAJ2K2FE = 3;
const QAKAJ2JUFU = 1024;
const QAKAJ2VAPAT6 = 640;
const DOKSERCADISTANCO = 28672;
const KRADOCENTRO = -128;
const TSIJETONA = 3072;
const TSIJEVASAKA = 320;
const LAMPOKROMO = 96;
const DISLAMPOSEPS = 2560;
const DISLAMPORADIO = 20480;
const DISLAMPOJ = 16;
const LAMPOPROVOJ = 1024;
const SAKOKRADO = 512;
const SAKOSEPS = 384;
const SAKOSEPSPROK = 768;
const SAKOPARALELA = 7 / 8;
const S2KAJ2H6KUNI = 512;
const SEKCIA = 224;
const K6H6MARXO = 160;
const K6H6MALPROKSIMA = 144;
const TU5EKKRADO = 1536;
const TU5EKKRADOKROMO = 640;
const VOJOPASO = 256;
const VOJORANDO = 5120;
const VOJOHXESUR = .6875;
function hazardo(semo, indekso) {
	return subRuva(Math.abs(Math.floor(semo)) + 1, Math.floor(indekso)) % 4096 / 4096;
}
function krudecoDe(tereno, raqa, kaq, p2somani) {
	let kmaPsazai = 1e400, kmaAlta = -1e400;
	for (const [dx, dz] of [
		[0, 0],
		[p2somani, 0],
		[-p2somani, 0],
		[0, p2somani],
		[0, -p2somani],
		[p2somani, p2somani],
		[-p2somani, p2somani],
		[p2somani, -p2somani],
		[-p2somani, -p2somani]
	]) {
		const l6da = tereno.l6da(raqa + dx, kaq + dz);
		if (l6da < kmaPsazai) kmaPsazai = l6da;
		if (l6da > kmaAlta) kmaAlta = l6da;
	}
	return kmaAlta - kmaPsazai;
}
function surSekuraT6lima(tereno, vem2, raqa, kaq) {
	return s2l2meTerePunkto(tereno, raqa, kaq) && tereno.l6da(raqa, kaq) > vem2 + TSEL2SAIJUFU && Math.max(krudecoDe(tereno, raqa, kaq, K2W2KPUKAZ), 0) < K2W2KL6DA;
}
function n2kDeEjo(tereno, hasukf2qani, raqa, kaq, sakxo) {
	const l6da = tereno.l6da(raqa, kaq);
	const kma = l6da - hasukf2qani.vem2;
	let n2k = -krudecoDe(tereno, raqa, kaq, K2W2KPUKAZ) * 4;
	if (kma < TSEL2SAIJUFU) n2k -= (TSEL2SAIJUFU - kma) * 10;
	if (l6da > VEM2PLOTEQ) n2k -= (l6da - VEM2PLOTEQ) * 4;
	n2k += sakxo;
	return n2k;
}
function trovuEjon(tk2ni, tereno, hasukf2qani, malpermesoj, s2l2meEjo, randoMargeno = PUKAZH6KUNI) {
	const famaf = (k2feK2pa) => (subRuva(tk2ni, k2feK2pa) % 512 / 512 - .5) * 256;
	let kmaXobe = null;
	let kmaN2k = -1e400;
	let s2t2bakano = null;
	let rezervaN2k = -1e400;
	let k2feK2pa = 0;
	for (let kaq = -16384; kaq <= CATU5EKPLOTEQ; kaq += VAPAT6H6KUNI) for (let raqa = -16384; raqa <= CATU5EKPLOTEQ; raqa += VAPAT6H6KUNI) {
		k2feK2pa++;
		if (!hasukf2qani.enQoxa(raqa, kaq)) continue;
		if (hasukf2qani.pukazDeQoxa(raqa, kaq) > -randoMargeno) continue;
		let tsiike = false;
		for (const [mx, mz, mr] of malpermesoj) if (Math.hypot(raqa - mx, kaq - mz) < mr) {
			tsiike = true;
			break;
		}
		if (tsiike) continue;
		const tsel2sai = surSekuraT6lima(tereno, hasukf2qani.vem2, raqa, kaq);
		const n2k = n2kDeEjo(tereno, hasukf2qani, raqa, kaq, famaf(k2feK2pa));
		if (s2l2meEjo) {
			if (s2l2meEjo(raqa, kaq) && n2k > kmaN2k) {
				kmaN2k = n2k;
				kmaXobe = {
					x: raqa,
					z: kaq
				};
			}
		} else if (tsel2sai && n2k > kmaN2k) {
			kmaN2k = n2k;
			kmaXobe = {
				x: raqa,
				z: kaq
			};
		}
		if (tsel2sai && n2k > rezervaN2k) {
			rezervaN2k = n2k;
			s2t2bakano = {
				x: raqa,
				z: kaq
			};
		}
	}
	return kmaXobe ?? s2t2bakano;
}
function tu5ekSx(ix, iz) {
	return ix * 32768 + iz;
}
function kf2Tu5ekKradon() {
	return {
		tu5ekoj: [],
		rondoj: [],
		krado: /* @__PURE__ */ new Map(),
		kradoRondoj: /* @__PURE__ */ new Map()
	};
}
function aldoniTu5ekon(krado, x, z, hw, hd, rot, domo = -1) {
	const indekso = krado.tu5ekoj.length;
	krado.tu5ekoj.push({
		x,
		z,
		hw,
		hd,
		kos: Math.cos(rot),
		sin: Math.sin(rot),
		domo
	});
	const r = Math.hypot(hw, hd) + TU5EKKRADOKROMO;
	const ix0 = Math.floor((x - r) / TU5EKKRADO), ix1 = Math.floor((x + r) / TU5EKKRADO);
	const iz0 = Math.floor((z - r) / TU5EKKRADO), iz1 = Math.floor((z + r) / TU5EKKRADO);
	for (let ix = ix0; ix <= ix1; ix++) for (let iz = iz0; iz <= iz1; iz++) {
		const sx = tu5ekSx(ix, iz);
		let listo = krado.krado.get(sx);
		if (!listo) {
			listo = [];
			krado.krado.set(sx, listo);
		}
		listo.push(indekso);
	}
}
function tu5ekoSekura(t, px, pz, krom) {
	const dx = px - t.x, dz = pz - t.z;
	const r = Math.hypot(t.hw, t.hd) + krom;
	if (dx * dx + dz * dz > r * r) return true;
	const lx = t.kos * dx - t.sin * dz, lz = t.sin * dx + t.kos * dz;
	const qx = Math.max(0, Math.abs(lx) - t.hw), qz = Math.max(0, Math.abs(lz) - t.hd);
	return qx * qx + qz * qz >= krom * krom;
}
function qun2Punkto(krado, px, pz, krom, ignoriDomo = -1) {
	const ix0 = Math.floor((px - krom) / TU5EKKRADO), ix1 = Math.floor((px + krom) / TU5EKKRADO);
	const iz0 = Math.floor((pz - krom) / TU5EKKRADO), iz1 = Math.floor((pz + krom) / TU5EKKRADO);
	for (let ix = ix0; ix <= ix1; ix++) for (let iz = iz0; iz <= iz1; iz++) {
		const sx = tu5ekSx(ix, iz);
		const listo = krado.krado.get(sx);
		if (listo) for (const indekso of listo) {
			const t = krado.tu5ekoj[indekso];
			if (ignoriDomo >= 0 && t.domo === ignoriDomo) continue;
			if (!tu5ekoSekura(t, px, pz, krom)) return false;
		}
		const listoR = krado.kradoRondoj.get(sx);
		if (listoR) for (const indekso of listoR) {
			const t = krado.rondoj[indekso];
			const dx = px - t.x, dz = pz - t.z;
			const r = t.r + krom;
			if (dx * dx + dz * dz < r * r) return false;
		}
	}
	return true;
}
function qun2PunktoTutaj(krado, px, pz, krom, ignoriDomo = -1) {
	for (const t of krado.tu5ekoj) {
		if (ignoriDomo >= 0 && t.domo === ignoriDomo) continue;
		if (!tu5ekoSekura(t, px, pz, krom)) return false;
	}
	for (const t of krado.rondoj) if (Math.hypot(px - t.x, pz - t.z) < t.r + krom) return false;
	return true;
}
function k6h6K6kuni(px, pz, sakoj) {
	let kma = 1e400;
	for (const s of sakoj) {
		const sx = s.bx - s.ax, sz = s.bz - s.az;
		const l2 = sx * sx + sz * sz;
		const t = l2 > 1 / 8 ? Math.max(0, Math.min(1, ((px - s.ax) * sx + (pz - s.az) * sz) / l2)) : 0;
		const dx = s.ax + sx * t - px, dz = s.az + sz * t - pz;
		const d2 = dx * dx + dz * dz;
		if (d2 < kma) kma = d2;
	}
	return Math.sqrt(kma);
}
function kf2SakoKradon() {
	return {
		sakoj: [],
		krado: /* @__PURE__ */ new Map()
	};
}
function aldoniSakonKraden(krado, s) {
	const indekso = krado.sakoj.length;
	krado.sakoj.push(s);
	const ix0 = Math.floor((Math.min(s.ax, s.bx) - SAKOSEPS) / SAKOKRADO);
	const ix1 = Math.floor((Math.max(s.ax, s.bx) + SAKOSEPS) / SAKOKRADO);
	const iz0 = Math.floor((Math.min(s.az, s.bz) - SAKOSEPS) / SAKOKRADO);
	const iz1 = Math.floor((Math.max(s.az, s.bz) + SAKOSEPS) / SAKOKRADO);
	for (let ix = ix0; ix <= ix1; ix++) for (let iz = iz0; iz <= iz1; iz++) {
		const sx = tu5ekSx(ix, iz);
		let listo = krado.krado.get(sx);
		if (!listo) {
			listo = [];
			krado.krado.set(sx, listo);
		}
		listo.push(indekso);
	}
}
function kf2SakoKradonDeSakoj(sakoj) {
	const krado = kf2SakoKradon();
	for (const s of sakoj) aldoniSakonKraden(krado, s);
	return krado;
}
function sakoProksimaParalele(krado, px, pz, dirX, dirZ) {
	const ix0 = Math.floor((px - SAKOSEPS) / SAKOKRADO), ix1 = Math.floor((px + SAKOSEPS) / SAKOKRADO);
	const iz0 = Math.floor((pz - SAKOSEPS) / SAKOKRADO), iz1 = Math.floor((pz + SAKOSEPS) / SAKOKRADO);
	for (let ix = ix0; ix <= ix1; ix++) for (let iz = iz0; iz <= iz1; iz++) {
		const listo = krado.krado.get(tu5ekSx(ix, iz));
		if (!listo) continue;
		for (const indekso of listo) {
			const s = krado.sakoj[indekso];
			const sx = s.bx - s.ax, sz = s.bz - s.az;
			const l2 = sx * sx + sz * sz;
			if (l2 < 1 / 8) continue;
			const len = Math.sqrt(l2);
			const t = Math.max(0, Math.min(1, ((px - s.ax) * sx + (pz - s.az) * sz) / l2));
			const dx = s.ax + sx * t - px, dz = s.az + sz * t - pz;
			if (dx * dx + dz * dz >= SAKOSEPS * SAKOSEPS) continue;
			if (Math.abs((dirX * sx + dirZ * sz) / len) > SAKOPARALELA) return true;
		}
	}
	return false;
}
function aldoniK6h6Sakojn(sakoj, n2k, sakoKrado) {
	for (let i = 0; i + 1 < n2k.length; i++) {
		const s = {
			ax: n2k[i][0],
			az: n2k[i][1],
			bx: n2k[i + 1][0],
			bz: n2k[i + 1][1]
		};
		sakoj.push(s);
		if (sakoKrado) aldoniSakonKraden(sakoKrado, s);
	}
}
function segmentoLibera(kunteksto, ax, az, bx, bz, ignoriDomo, kromBaro, kontroliLarĝon) {
	const { tereno, tu5ekKrado } = kunteksto;
	const len = Math.hypot(bx - ax, bz - az);
	const paŝoj = Math.max(1, Math.ceil(len / 64));
	const nx = len > 1 / 512 ? -(bz - az) / len : 0;
	const nz = len > 1 / 512 ? (bx - ax) / len : 0;
	const rando = 120;
	for (let i = 0; i <= paŝoj; i++) {
		const t = i / paŝoj;
		const raqa = ax + (bx - ax) * t, kaq = az + (bz - az) * t;
		if (!s2l2meTerePunkto(tereno, raqa, kaq)) return false;
		if (kontroliLarĝon) {
			if (!s2l2meTerePunkto(tereno, raqa + nx * rando, kaq + nz * rando)) return false;
			if (!s2l2meTerePunkto(tereno, raqa - nx * rando, kaq - nz * rando)) return false;
		}
		if (!qun2Punkto(tu5ekKrado, raqa, kaq, kromBaro, ignoriDomo)) return false;
	}
	return true;
}
function vojoSpacoSekura(kunteksto, n2k) {
	if (n2k.length < 2) return false;
	const longoj = [];
	let tutaLongo = 0;
	for (let i = 0; i + 1 < n2k.length; i++) {
		const len = Math.hypot(n2k[i + 1][0] - n2k[i][0], n2k[i + 1][1] - n2k[i][1]);
		longoj.push(len);
		tutaLongo += len;
	}
	let akum = 0;
	for (let i = 0; i + 1 < n2k.length; i++) {
		const ax = n2k[i][0], az = n2k[i][1], bx = n2k[i + 1][0], bz = n2k[i + 1][1];
		const len = longoj[i];
		if (len < 1 / 512) continue;
		const dirX = (bx - ax) / len, dirZ = (bz - az) / len;
		const paŝoj = Math.max(1, Math.ceil(len / 160));
		for (let k = 0; k <= paŝoj; k++) {
			const s = akum + len * k / paŝoj;
			if (s <= SAKOSEPSPROK || s >= tutaLongo - SAKOSEPSPROK) continue;
			const px = ax + (bx - ax) * k / paŝoj, pz = az + (bz - az) * k / paŝoj;
			if (sakoProksimaParalele(kunteksto.sakoKrado, px, pz, dirX, dirZ)) return false;
		}
		akum += len;
	}
	return true;
}
function validaVojo(kunteksto, n2k, ignoriDomo) {
	if (n2k.length < 2) return false;
	for (let i = 0; i + 1 < n2k.length; i++) if (!segmentoLibera(kunteksto, n2k[i][0], n2k[i][1], n2k[i + 1][0], n2k[i + 1][1], ignoriDomo, K6H6MALPROKSIMA, true)) return false;
	return vojoSpacoSekura(kunteksto, n2k);
}
function resampleVojo(n2k, paso) {
	if (n2k.length < 2) return n2k;
	const longoj = [0];
	let tuta = 0;
	for (let i = 1; i < n2k.length; i++) {
		tuta += Math.hypot(n2k[i][0] - n2k[i - 1][0], n2k[i][1] - n2k[i - 1][1]);
		longoj.push(tuta);
	}
	if (tuta < 1) return [n2k[0], n2k[n2k.length - 1]];
	const rezulto = [[n2k[0][0], n2k[0][1]]];
	let segmento = 0;
	for (let celo = paso; celo < tuta - paso * 1 / 2; celo += paso) {
		while (segmento + 1 < n2k.length - 1 && longoj[segmento + 1] < celo) segmento++;
		const l = longoj[segmento + 1] - longoj[segmento];
		const t = l > 1 / 512 ? (celo - longoj[segmento]) / l : 0;
		const a = n2k[segmento], b = n2k[segmento + 1];
		rezulto.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
	}
	const lasta = n2k[n2k.length - 1];
	const antaŭa = rezulto[rezulto.length - 1];
	if (Math.hypot(lasta[0] - antaŭa[0], lasta[1] - antaŭa[1]) > 8) rezulto.push([lasta[0], lasta[1]]);
	else rezulto[rezulto.length - 1] = [lasta[0], lasta[1]];
	return rezulto;
}
function glataVojo(kruda, ripetoj, paso) {
	let kuranta = kruda;
	for (let r = 0; r < ripetoj; r++) {
		if (kuranta.length < 3) break;
		const sekva = [kuranta[0]];
		for (let i = 0; i + 1 < kuranta.length; i++) {
			const a = kuranta[i], b = kuranta[i + 1];
			if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 8) continue;
			sekva.push([a[0] * 3 / 4 + b[0] * 1 / 4, a[1] * 3 / 4 + b[1] * 1 / 4]);
			sekva.push([a[0] * 1 / 4 + b[0] * 3 / 4, a[1] * 1 / 4 + b[1] * 3 / 4]);
		}
		const lasta = kuranta[kuranta.length - 1];
		const fina = sekva[sekva.length - 1];
		if (Math.hypot(fina[0] - lasta[0], fina[1] - lasta[1]) < 8) sekva[sekva.length - 1] = [lasta[0], lasta[1]];
		else sekva.push([lasta[0], lasta[1]]);
		kuranta = sekva;
	}
	return resampleVojo(kuranta, paso);
}
function organikaVojo(kunteksto, ax, az, bx, bz, semo, ignoriDomo = -1, flekseblo = 1) {
	const { tereno, hasukf2qani, tu5ekKrado } = kunteksto;
	if (Math.hypot(bx - ax, bz - az) < 128) return segmentoLibera(kunteksto, ax, az, bx, bz, ignoriDomo, K6H6MALPROKSIMA, true) ? [[ax, az], [bx, bz]] : null;
	const minX = Math.floor((Math.min(ax, bx) - VOJORANDO) / VOJOPASO) * VOJOPASO;
	const maxX = Math.ceil((Math.max(ax, bx) + VOJORANDO) / VOJOPASO) * VOJOPASO;
	const minZ = Math.floor((Math.min(az, bz) - VOJORANDO) / VOJOPASO) * VOJOPASO;
	const maxZ = Math.ceil((Math.max(az, bz) + VOJORANDO) / VOJOPASO) * VOJOPASO;
	const W = Math.round((maxX - minX) / VOJOPASO) + 1;
	const H = Math.round((maxZ - minZ) / VOJOPASO) + 1;
	const N = W * H;
	const stato = new Uint8Array(N);
	const kostoCache = new Float32Array(N);
	const nodoX = (ix) => minX + ix * VOJOPASO;
	const nodoZ = (iz) => minZ + iz * VOJOPASO;
	const takseNodon = (ix, iz) => {
		const id = iz * W + ix;
		if (stato[id] !== 0) return stato[id] === 2;
		const raqa = nodoX(ix), kaq = nodoZ(iz);
		let libera = s2l2meTerePunkto(tereno, raqa, kaq);
		if (libera) {
			const rando = 120;
			for (const [ox, oz] of [
				[rando, 0],
				[-120, 0],
				[0, rando],
				[0, -120]
			]) if (!s2l2meTerePunkto(tereno, raqa + ox, kaq + oz)) {
				libera = false;
				break;
			}
		}
		if (libera && !qun2Punkto(tu5ekKrado, raqa, kaq, K6H6MARXO, ignoriDomo)) libera = false;
		if (!libera) {
			stato[id] = 1;
			return false;
		}
		stato[id] = 2;
		const h = tereno.l6da(raqa, kaq);
		let k = 1 + Math.max(Math.abs(tereno.l6da(raqa + 512, kaq) - tereno.l6da(raqa - 512, kaq)), Math.abs(tereno.l6da(raqa, kaq + 512) - tereno.l6da(raqa, kaq - 512))) * 7 / 2048;
		if (h > VEM2PLOTEQ) k += Math.min(2, (h - VEM2PLOTEQ) / 512);
		const meandro = Math.sin(raqa * 7 / 4096 + semo * 11 / 8) * Math.cos(kaq * 3 / 2048 - semo * 15 / 8) + .5 * Math.sin((raqa + kaq) * 9 / 4096 + semo * 3 / 8);
		k *= 1 + 21 / 64 * (meandro + 1) * flekseblo;
		kostoCache[id] = k;
		return true;
	};
	const proksimaNodo = (px, pz) => {
		const ix0 = Math.round((px - minX) / VOJOPASO), iz0 = Math.round((pz - minZ) / VOJOPASO);
		for (let r = 0; r <= 5; r++) for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
			if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
			const ix = ix0 + dx, iz = iz0 + dz;
			if (ix < 0 || iz < 0 || ix >= W || iz >= H) continue;
			if (takseNodon(ix, iz)) return iz * W + ix;
		}
		return -1;
	};
	const saId = proksimaNodo(ax, az), ceId = proksimaNodo(bx, bz);
	if (saId < 0 || ceId < 0) return null;
	const g = new Float64Array(N).fill(1e400);
	const de = new Int32Array(N).fill(-1);
	const fermita = new Uint8Array(N);
	const amasoI = [];
	const amasoF = [];
	const aldonu = (id, f) => {
		let i = amasoI.length;
		amasoI.push(id);
		amasoF.push(f);
		while (i > 0) {
			const p = i - 1 >> 1;
			if (amasoF[p] <= amasoF[i]) break;
			const tmpI = amasoI[p], tmpF = amasoF[p];
			amasoI[p] = amasoI[i];
			amasoF[p] = amasoF[i];
			amasoI[i] = tmpI;
			amasoF[i] = tmpF;
			i = p;
		}
	};
	const elprenu = () => {
		const unua = amasoI[0];
		const lastaI = amasoI.pop(), lastaF = amasoF.pop();
		if (amasoI.length) {
			amasoI[0] = lastaI;
			amasoF[0] = lastaF;
			let i = 0;
			for (;;) {
				const l = 2 * i + 1, r = l + 1;
				let m = i;
				if (l < amasoI.length && amasoF[l] < amasoF[m]) m = l;
				if (r < amasoI.length && amasoF[r] < amasoF[m]) m = r;
				if (m === i) break;
				const tmpI = amasoI[m], tmpF = amasoF[m];
				amasoI[m] = amasoI[i];
				amasoF[m] = amasoF[i];
				amasoI[i] = tmpI;
				amasoF[i] = tmpF;
				i = m;
			}
		}
		return unua;
	};
	const heŭ = (ix, iz) => Math.hypot(nodoX(ix) - bx, nodoZ(iz) - bz) * VOJOHXESUR;
	const saX = saId % W, saZ = Math.floor(saId / W);
	g[saId] = 0;
	aldonu(saId, heŭ(saX, saZ));
	const DIREKTOJ = [
		[
			1,
			0,
			1
		],
		[
			-1,
			0,
			1
		],
		[
			0,
			1,
			1
		],
		[
			0,
			-1,
			1
		],
		[
			1,
			1,
			Math.SQRT2
		],
		[
			1,
			-1,
			Math.SQRT2
		],
		[
			-1,
			1,
			Math.SQRT2
		],
		[
			-1,
			-1,
			Math.SQRT2
		]
	];
	while (amasoI.length) {
		const kuranta = elprenu();
		if (fermita[kuranta]) continue;
		fermita[kuranta] = 1;
		if (kuranta === ceId) break;
		const cx = kuranta % W, cz = Math.floor(kuranta / W);
		for (const [dx, dz, diag] of DIREKTOJ) {
			const nx = cx + dx, nz = cz + dz;
			if (nx < 0 || nz < 0 || nx >= W || nz >= H) continue;
			if (dx !== 0 && dz !== 0) {
				if (!takseNodon(cx + dx, cz) || !takseNodon(cx, cz + dz)) continue;
				const mx = (nodoX(cx) + nodoX(nx)) / 2, mz = (nodoZ(cz) + nodoZ(nz)) / 2;
				if (!s2l2meTerePunkto(tereno, mx, mz) || !qun2Punkto(tu5ekKrado, mx, mz, K6H6MARXO, ignoriDomo)) continue;
			}
			if (!takseNodon(nx, nz)) continue;
			const nid = nz * W + nx;
			if (fermita[nid]) continue;
			const paŝo = VOJOPASO * diag;
			const ng = g[kuranta] + paŝo * kostoCache[nid];
			if (ng < g[nid]) {
				g[nid] = ng;
				de[nid] = kuranta;
				aldonu(nid, ng + heŭ(nx, nz));
			}
		}
	}
	if (ceId !== saId && de[ceId] < 0) return null;
	const kruda = [];
	let kuranta = ceId;
	for (;;) {
		kruda.push([nodoX(kuranta % W), nodoZ(Math.floor(kuranta / W))]);
		if (kuranta === saId) break;
		kuranta = de[kuranta];
		if (kuranta < 0) return null;
	}
	kruda.reverse();
	const unua = kruda[0];
	if (Math.hypot(unua[0] - ax, unua[1] - az) > 8) kruda.unshift([ax, az]);
	else kruda[0] = [ax, az];
	const lasta = kruda[kruda.length - 1];
	if (Math.hypot(lasta[0] - bx, lasta[1] - bz) > 8) kruda.push([bx, bz]);
	else kruda[kruda.length - 1] = [bx, bz];
	const kandidatoj = [
		glataVojo(kruda, 2, 640),
		glataVojo(kruda, 1, 640),
		resampleVojo(kruda, 640)
	];
	for (const kandidato of kandidatoj) if (validaVojo(kunteksto, kandidato, ignoriDomo)) return kandidato;
	if (validaVojo(kunteksto, kruda, ignoriDomo)) return kruda;
	return null;
}
function kajoPunkto(x, z, ux, uz, t) {
	return [x + ux * t, z + uz * t];
}
function kajoEstasAkvo(tereno, x, z) {
	return tereno.tsasa(x, z) && tereno.l6da(x, z) < tereno.vem2(x, z);
}
function kajoDirektoValidas(tereno, hasukf2qani, x, z, ux, uz) {
	const [landX, landZ] = kajoPunkto(x, z, ux, uz, QAKAJ2JUFU / 2);
	const [seaX, seaZ] = kajoPunkto(x, z, ux, uz, -512);
	if (!hasukf2qani.enQoxa(landX, landZ) || !hasukf2qani.enQoxa(seaX, seaZ)) return false;
	if (!s2l2meTerePunkto(tereno, landX, landZ)) return false;
	const maraVem2 = tereno.vem2(x, z);
	const landL6da = tereno.l6da(landX, landZ);
	if (landL6da < maraVem2 + 16 || landL6da > maraVem2 + 256) return false;
	if (!kajoEstasAkvo(tereno, seaX, seaZ)) return false;
	const [mezaX, mezaZ] = kajoPunkto(x, z, ux, uz, -256);
	if (!tereno.tsasa(mezaX, mezaZ)) return false;
	const px = -uz, pz = ux;
	for (const s of [-1, 1]) if (!tereno.tsasa(mezaX + px * 112 * s, mezaZ + pz * 112 * s)) return false;
	return true;
}
function kajoDirektoN2k(tereno, x, z, ux, uz) {
	let n2k = 0;
	for (const t of [
		256,
		512,
		768
	]) {
		const [qx, qz] = kajoPunkto(x, z, ux, uz, -t);
		if (kajoEstasAkvo(tereno, qx, qz)) n2k += 3;
		else if (tereno.tsasa(qx, qz)) n2k += 1;
	}
	for (const t of [
		768,
		1024,
		1280
	]) {
		const [qx, qz] = kajoPunkto(x, z, ux, uz, t);
		if (s2l2meTerePunkto(tereno, qx, qz)) n2k += 2;
	}
	const [landX, landZ] = kajoPunkto(x, z, ux, uz, QAKAJ2JUFU / 2);
	n2k -= (tereno.l6da(landX, landZ) - tereno.vem2(x, z)) / 32;
	return n2k;
}
function troviCxefojn(tereno, hasukf2qani, sost2, vepat6ni) {
	const cxefojnCsara = [];
	for (let kaq = -28672; kaq <= DOKSERCADISTANCO; kaq += vepat6ni) for (let raqa = -28672; raqa <= DOKSERCADISTANCO; raqa += vepat6ni) {
		if (Math.max(Math.abs(raqa - KRADOCENTRO), Math.abs(kaq - KRADOCENTRO)) > 23936) continue;
		if (hasukf2qani.proksimeDeRando && !hasukf2qani.proksimeDeRando(raqa, kaq)) continue;
		if (!hasukf2qani.enQoxa(raqa, kaq)) continue;
		if (!tereno.tsasa(raqa, kaq)) continue;
		if (tereno.l6da(raqa, kaq) > tereno.vem2(raqa, kaq) - 16) continue;
		const dist = Math.hypot(raqa - sost2.x, kaq - sost2.z);
		if (dist < QAKAJ2H6KUNISAXE || dist > QAKAJ2H6KUNITLAKAK) continue;
		let kmaN2k = -1e400, kmaNx = 0, kmaNz = 0;
		for (let di = 0; di < 32; di++) {
			const angulo = di * Math.PI * 2 / 32;
			const ux = Math.sin(angulo), uz = Math.cos(angulo);
			if (!kajoDirektoValidas(tereno, hasukf2qani, raqa, kaq, ux, uz)) continue;
			const n2k = kajoDirektoN2k(tereno, raqa, kaq, ux, uz);
			if (n2k > kmaN2k) {
				kmaN2k = n2k;
				kmaNx = ux;
				kmaNz = uz;
			}
		}
		if (kmaN2k === -1e400) continue;
		cxefojnCsara.push({
			x: raqa,
			z: kaq,
			nx: kmaNx,
			nz: kmaNz,
			dist
		});
	}
	return cxefojnCsara;
}
function sukf2qiCxefojn(hahaca1araK2paidato, tereno, hasukf2qani, sost2, maks) {
	const haca1ara = hahaca1araK2paidato.map((hak2pa) => {
		const al = Math.hypot(sost2.x - hak2pa.x, sost2.z - hak2pa.z);
		const havepat6ni = Math.max(2, Math.round(al / QAKAJ2VAPAT6));
		let hatsasa = 0;
		for (let k2fe = 1; k2fe <= havepat6ni; k2fe++) {
			const vap6zukani = k2fe / havepat6ni;
			if (!s2l2meTerePunkto(tereno, hak2pa.x + (sost2.x - hak2pa.x) * vap6zukani, hak2pa.z + (sost2.z - hak2pa.z) * vap6zukani)) hatsasa++;
		}
		return {
			k: hak2pa,
			n2k: -hatsasa * 512 - hak2pa.dist
		};
	});
	haca1ara.sort((raqa, b) => b.n2k - raqa.n2k);
	const hasukf2qita = [];
	for (const haca1araK2pa of haca1ara) {
		if (hasukf2qita.length >= maks) break;
		const hak2pa = haca1araK2pa.k;
		let tsiike = false;
		for (const raqa of hasukf2qita) if (Math.hypot(raqa.x - hak2pa.x, raqa.z - hak2pa.z) < QAKAJ2H6KUNIPUKAZ) {
			tsiike = true;
			break;
		}
		if (tsiike) continue;
		if (hasukf2qani.proksimeDeRando && !hasukf2qani.proksimeDeRando(hak2pa.x, hak2pa.z)) continue;
		hasukf2qita.push(hak2pa);
	}
	return hasukf2qita;
}
function kajoTu5ekKun(krado, x, z, s2sabo) {
	const ux = Math.sin(s2sabo), uz = Math.cos(s2sabo);
	const kos = Math.cos(s2sabo), sin = Math.sin(s2sabo);
	for (const lz of [
		-448,
		-320,
		-192,
		0,
		192,
		320,
		448
	]) for (const lx of [
		-112,
		0,
		112
	]) if (!qun2PunktoTutaj(krado, x + kos * lx + ux * lz, z - sin * lx + uz * lz, 48)) return false;
	return true;
}
function hatafkaqDeKaxte(kaxte, b6vakanta) {
	const NS = b6vakanta.hak6h6.filter((cak6h6) => cak6h6.kanto === "NS");
	const EW = b6vakanta.hak6h6.filter((cak6h6) => cak6h6.kanto === "EW");
	const pukazP2somani = 1;
	const hatafkaq = [];
	const hakix2 = /* @__PURE__ */ new Set();
	for (const ns of NS) for (const ew of EW) {
		const lx = ns.haxekuxa, lz = ew.haxekuxa;
		if (lz < ns.l6 - pukazP2somani || lz > ns.sai + pukazP2somani) continue;
		if (lx < ew.l6 - pukazP2somani || lx > ew.sai + pukazP2somani) continue;
		const hak2pa = lx + "," + lz;
		if (hakix2.has(hak2pa)) continue;
		hakix2.add(hak2pa);
		const kfekoc2kaij = [];
		if (!NS.some((cak6h6) => Math.abs(cak6h6.haxekuxa - lx) < pukazP2somani && cak6h6.sai > lz + pukazP2somani)) kfekoc2kaij.push([0, 1]);
		if (!NS.some((cak6h6) => Math.abs(cak6h6.haxekuxa - lx) < pukazP2somani && cak6h6.l6 < lz - pukazP2somani)) kfekoc2kaij.push([0, -1]);
		if (!EW.some((cak6h6) => Math.abs(cak6h6.haxekuxa - lz) < pukazP2somani && cak6h6.sai > lx + pukazP2somani)) kfekoc2kaij.push([1, 0]);
		if (!EW.some((cak6h6) => Math.abs(cak6h6.haxekuxa - lz) < pukazP2somani && cak6h6.l6 < lx - pukazP2somani)) kfekoc2kaij.push([-1, 0]);
		if (!kfekoc2kaij.length) continue;
		hatafkaq.push({
			x: kaxte.ofsX + lx,
			z: kaxte.ofsZ + lz,
			kfekoc2kaij
		});
	}
	return hatafkaq;
}
function kfekoc2kaijEstas(hatafkaq, dx, dz) {
	const dist = Math.hypot(dx, dz) || 64;
	for (const [lx, lz] of hatafkaq.kfekoc2kaij) if ((lx * dx + lz * dz) / dist > .5) return true;
	return false;
}
function vojoDeHatafkaq(kunteksto, hatafkaq, uzitaj, celo, semo, ignoriDomo = -1) {
	const kandidatoj = hatafkaq.map((raqa) => {
		const dx = celo.x - raqa.x, dz = celo.z - raqa.z;
		const dist = Math.hypot(dx, dz);
		let n2k = dist;
		if (uzitaj.has(raqa.x + "," + raqa.z)) n2k += 8192;
		if (kfekoc2kaijEstas(raqa, dx, dz)) n2k -= 4096;
		return {
			raqa,
			dist,
			n2k
		};
	}).filter((k) => k.dist >= 64).sort((a, b) => a.n2k - b.n2k);
	for (const k of kandidatoj.slice(0, 10)) {
		const vojo = organikaVojo(kunteksto, k.raqa.x, k.raqa.z, celo.x, celo.z, Math.floor(semo + k.raqa.x * (3 / 64) + k.raqa.z * (7 / 64)), ignoriDomo);
		if (vojo) return {
			saxe: {
				x: k.raqa.x,
				z: k.raqa.z
			},
			vojo
		};
	}
	return null;
}
function vojoInterKaxtej(kunteksto, h1, h2, uzitaj, semo) {
	const paroj = [];
	for (const a of h1) for (const b of h2) {
		const dx = b.x - a.x, dz = b.z - a.z;
		const dist = Math.hypot(dx, dz);
		if (dist < 2048) continue;
		let n2k = dist;
		if (uzitaj.has(a.x + "," + a.z)) n2k += 8192;
		if (uzitaj.has(b.x + "," + b.z)) n2k += 8192;
		if (kfekoc2kaijEstas(a, dx, dz)) n2k -= 4096;
		if (kfekoc2kaijEstas(b, -dx, -dz)) n2k -= 4096;
		paroj.push({
			a,
			b,
			dist,
			n2k
		});
	}
	paroj.sort((a, b) => a.n2k - b.n2k);
	for (const p of paroj.slice(0, 8)) {
		const vojo = organikaVojo(kunteksto, p.a.x, p.a.z, p.b.x, p.b.z, Math.floor(semo + 64));
		if (vojo) return {
			saxe: {
				x: p.a.x,
				z: p.a.z
			},
			vojo,
			fino: {
				x: p.b.x,
				z: p.b.z
			}
		};
	}
	return null;
}
function s2l2meDomoTere(tereno, x, z) {
	let kma = 1e400, kmaMaks = -1e400;
	for (const [ox, oz] of [
		[0, 0],
		[320, 320],
		[320, -320],
		[-320, 320],
		[-320, -320],
		[320, 0],
		[-320, 0],
		[0, 320],
		[0, -320],
		[256, 256],
		[256, -256],
		[-256, 256],
		[-256, -256],
		[256, 0],
		[-256, 0],
		[0, 256],
		[0, -256],
		[256, 128],
		[-256, 128],
		[128, 256],
		[-128, 256],
		[256, -128],
		[-256, -128],
		[128, -256],
		[-128, -256]
	]) {
		const px = x + ox, pz = z + oz;
		if (!s2l2meTerePunkto(tereno, px, pz)) return false;
		const h = tereno.l6da(px, pz);
		if (h < kma) kma = h;
		if (h > kmaMaks) kmaMaks = h;
	}
	return kmaMaks - kma <= 320;
}
function s2l2meKukTere(tereno, x, z) {
	let kma = 1e400, kmaMaks = -1e400;
	for (const [ox, oz] of [
		[0, 0],
		[384, 384],
		[384, -384],
		[-384, 384],
		[-384, -384],
		[384, 0],
		[-384, 0],
		[0, 384],
		[0, -384]
	]) {
		const px = x + ox, pz = z + oz;
		if (!s2l2meTerePunkto(tereno, px, pz)) return false;
		const h = tereno.l6da(px, pz);
		if (h < kma) kma = h;
		if (h > kmaMaks) kmaMaks = h;
	}
	return kmaMaks - kma <= 256;
}
function lokaTere(tereno, ofsX, ofsZ) {
	return {
		l6da: (raqa, kaq) => tereno.l6da(ofsX + raqa, ofsZ + kaq),
		vem2: (raqa, kaq) => tereno.vem2(ofsX + raqa, ofsZ + kaq),
		tsasa: (raqa, kaq) => tereno.tsasa(ofsX + raqa, ofsZ + kaq),
		enQoxa: (raqa, kaq) => tereno.enQoxa(ofsX + raqa, ofsZ + kaq)
	};
}
function troviKukEjon(ptalu, k2poj, tereno, ofsX, ofsZ, semo) {
	const { TONA } = qox2n2kSef4({
		ptaluPal6: ptalu.ptaluPal6,
		k6liqPal6: ptalu.k6liqPal6
	});
	const pal6 = ptalu.ptaluPal6;
	const enkrado = new Set(k2poj.map(([c, r]) => c + "," + r));
	const viditaj = /* @__PURE__ */ new Set();
	let kmaXobe = null;
	let kmaN2k = 1e400;
	let indekso = 0;
	for (const [col, row] of k2poj) for (const [dc, dr] of [
		[1, 0],
		[-1, 0],
		[0, 1],
		[0, -1]
	]) {
		const nc = col + dc, nr = row + dr;
		if (Math.abs(nc) <= pal6 && Math.abs(nr) <= pal6) continue;
		const sx = nc + "," + nr;
		if (enkrado.has(sx) || viditaj.has(sx)) continue;
		viditaj.add(sx);
		const lx = nc * TONA, lz = nr * TONA;
		if (!s2l2meKukTere(tereno, ofsX + lx, ofsZ + lz)) continue;
		const n2k = Math.hypot(lx, lz) + hazardo(semo, indekso++) * 1536;
		if (n2k < kmaN2k) {
			kmaN2k = n2k;
			kmaXobe = {
				x: lx,
				z: lz
			};
		}
	}
	return kmaXobe;
}
function lampoLokoValidas(tereno, krado, sakoj, domaroj, lampoj, x, z) {
	if (!s2l2meTerePunkto(tereno, x, z)) return false;
	if (!qun2Punkto(krado, x, z, LAMPOKROMO, -1)) return false;
	for (const d of domaroj) {
		const dx = x - d.x, dz = z - d.z;
		const lx = d.cos * dx - d.sin * dz, lz = d.sin * dx + d.cos * dz;
		if (Math.abs(lx) < 352 && Math.abs(lz) < 352) return false;
	}
	if (k6h6K6kuni(x, z, sakoj) < 224) return false;
	for (const l of lampoj) if (Math.hypot(x - l.x, z - l.z) < 320) return false;
	return true;
}
function metiLampon(hazace, tereno, krado, sakoj, domaroj, lampoj, x, z) {
	if (!lampoLokoValidas(tereno, krado, sakoj, domaroj, lampoj, x, z)) return false;
	lampoj.push({
		x,
		z
	});
	hazace.push({
		x,
		z,
		pudal: "hxeuxfoPa12",
		s2sabo: Math.PI / 4
	});
	return true;
}
function punktoSurVojo(n2k, disto) {
	let rest = disto;
	for (let i = 0; i + 1 < n2k.length; i++) {
		const ax = n2k[i][0], az = n2k[i][1];
		const bx = n2k[i + 1][0], bz = n2k[i + 1][1];
		const len = Math.hypot(bx - ax, bz - az);
		if (len < 1 / 512) continue;
		if (rest <= len) {
			const t = rest / len;
			return {
				x: ax + (bx - ax) * t,
				z: az + (bz - az) * t,
				nx: -(bz - az) / len,
				nz: (bx - ax) / len
			};
		}
		rest -= len;
	}
	return null;
}
function vojoLongeco(n2k) {
	let tuta = 0;
	for (let i = 0; i + 1 < n2k.length; i++) tuta += Math.hypot(n2k[i + 1][0] - n2k[i][0], n2k[i + 1][1] - n2k[i][1]);
	return tuta;
}
function plantiLampojnSurVojo(hazace, tereno, krado, sakoj, domaroj, lampoj, n2k, semo) {
	const longeco = vojoLongeco(n2k);
	if (longeco < 768) return;
	let disto = 640 + hazardo(semo, 1) * 1536;
	let flanko = hazardo(semo, 2) < .5 ? 1 : -1;
	while (disto < longeco - 384) {
		const p = punktoSurVojo(n2k, disto);
		if (!p) break;
		if (hazardo(semo, 64 + Math.floor(disto / 64)) >= 1 / 6) {
			let metita = false;
			for (const s of [flanko, -flanko]) if (metiLampon(hazace, tereno, krado, sakoj, domaroj, lampoj, p.x + p.nx * TSIJEVASAKA * s, p.z + p.nz * TSIJEVASAKA * s)) {
				metita = true;
				break;
			}
			if (metita) flanko = -flanko;
		}
		disto += TSIJETONA * (.75 + hazardo(semo, 32 + Math.floor(disto / 64)) * 8 / 8);
	}
}
function plantiDissantajnLampojn(hazace, tereno, krado, sakoj, domaroj, lampoj, hasukf2qani, semo) {
	let metitaj = 0;
	for (let provo = 0; provo < LAMPOPROVOJ && metitaj < DISLAMPOJ; provo++) {
		const angulo = hazardo(semo, provo * 3 + 1) * Math.PI * 2;
		const disto = Math.sqrt(hazardo(semo, provo * 3 + 2)) * DISLAMPORADIO;
		const x = Math.cos(angulo) * disto, z = Math.sin(angulo) * disto;
		if (!s2l2meKukTere(tereno, x, z)) continue;
		if (!lampoLokoValidas(tereno, krado, sakoj, domaroj, lampoj, x, z)) continue;
		if (lampoj.some((l) => Math.hypot(l.x - x, l.z - z) < DISLAMPOSEPS)) continue;
		if (hasukf2qani.proksimeDeRando?.(x, z)) continue;
		if (metiLampon(hazace, tereno, krado, sakoj, domaroj, lampoj, x, z)) metitaj++;
	}
}
function vepaqKekk612sai(tk2ni, mut6q, hasukf2qani) {
	const ruvaRaqa = subRuva(tk2ni, K6SIZAFRAQA);
	const ruvaHakaxte = subRuva(tk2ni, K6SIZAFHAKAXTE);
	const ruvaKrompo = subRuva(tk2ni, K6SIZAFKROMPO);
	const ruvaOrnamo = subRuva(tk2ni, K6SIZAFORNAMO);
	const hakaxte = [];
	const hak6h6 = [];
	const haqakaj2 = [];
	const hazace = [];
	const tsiq = SKULPTAORIGINO;
	const akva = vek2feTsasa(272, 256, tsiq, (raqa, kaq) => mut6q.l6da(raqa, kaq), hasukf2qani.enQoxa, mut6q.hatsiq, mut6q.tsasaMasko, {
		vem2: hasukf2qani.vem2,
		tsofLas: true
	});
	const kozuL6da = (raqa, kaq) => mut6q.l6da(raqa, kaq) - px01oBikuba(akva.hah6k6, 272, 256, tsiq, raqa, kaq);
	const kozuTsasa = (raqa, kaq) => tsasaJe(akva, 272, 256, tsiq, raqa, kaq);
	const kozuVem2 = (raqa, kaq) => {
		const vem2 = vem2Je(akva, 272, 256, tsiq, raqa, kaq);
		return Number.isFinite(vem2) ? vem2 : hasukf2qani.vem2;
	};
	const tereno = {
		l6da: kozuL6da,
		vem2: kozuVem2,
		tsasa: kozuTsasa,
		enQoxa: hasukf2qani.enQoxa
	};
	const cefaGpukaz = 2 + ruvaHakaxte % 2;
	const ptaluG = {
		ptaluPal6: cefaGpukaz,
		k6liqPal6: "vakox2qita"
	};
	const ptaluD = {
		ptaluPal6: 2 + (ruvaHakaxte >>> 4) % 2,
		k6liqPal6: "kvar"
	};
	const s2l2meK2pojnPor = (ptalu, x, z) => sukf2qiQox2n2kK2pojn({
		ptaluPal6: ptalu.ptaluPal6,
		k6liqPal6: ptalu.k6liqPal6
	}, lokaTere(tereno, x, z));
	let cefa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, [], (x, z) => s2l2meK2pojnPor(ptaluG, x, z).length >= 5);
	if (!cefa) cefa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, [], (x, z) => s2l2meK2pojnPor(ptaluG, x, z).length >= 1);
	if (!cefa) cefa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, [], (x, z) => s2l2meK2pojnPor(ptaluG, x, z).length >= 5, 4096);
	if (!cefa) cefa = trovuEjon(ruvaRaqa, tereno, hasukf2qani, [], (x, z) => s2l2meK2pojnPor(ptaluG, x, z).length >= 1, 4096);
	if (!cefa) return {
		hakaxte,
		hak6h6,
		haqakaj2,
		hazace
	};
	const gelesK2poj = s2l2meK2pojnPor(ptaluG, cefa.x, cefa.z);
	if (!gelesK2poj.length) return {
		hakaxte,
		hak6h6,
		haqakaj2,
		hazace
	};
	const kukEjo = troviKukEjon(ptaluG, gelesK2poj, tereno, cefa.x, cefa.z, ruvaHakaxte);
	hakaxte.push({
		ksaka: "Geles",
		ptaluPal6: cefaGpukaz,
		k6liqPal6: "vakox2qita",
		ofsX: cefa.x,
		ofsZ: cefa.z,
		kekufxeso: ruvaHakaxte % 3 !== 0,
		hahufwuk2: true,
		tlunakHak6liq: kukEjo ? [{
			x: kukEjo.x,
			z: kukEjo.z,
			hunaq: "qaman2",
			rot: Math.PI,
			c2w2q: "sost2",
			kuk: true,
			c2k: true
		}] : []
	});
	if (kukEjo) hazace.push({
		x: cefa.x + kukEjo.x,
		z: cefa.z + kukEjo.z,
		pudal: "spacosxipo"
	});
	if (ruvaHakaxte % 4 === 1) {
		let p2sadi = trovuEjon(subRuva(tk2ni, 17), tereno, hasukf2qani, [[
			cefa.x,
			cefa.z,
			16384
		]], (x, z) => s2l2meK2pojnPor(ptaluD, x, z).length >= 4);
		if (!p2sadi) p2sadi = trovuEjon(subRuva(tk2ni, 17), tereno, hasukf2qani, [[
			cefa.x,
			cefa.z,
			16384
		]], (x, z) => s2l2meK2pojnPor(ptaluD, x, z).length >= 1);
		if (p2sadi) hakaxte.push({
			ksaka: "Dua",
			ptaluPal6: ptaluD.ptaluPal6,
			k6liqPal6: "kvar",
			ofsX: p2sadi.x,
			ofsZ: p2sadi.z,
			kekufxeso: false,
			hahufwuk2: true,
			tlunakHak6liq: []
		});
	}
	const b6vakantoj = hakaxte.map((kaxte) => kf2Qox2n2kB6vakanta({
		ptaluPal6: kaxte.ptaluPal6,
		k6liqPal6: kaxte.k6liqPal6
	}, void 0, kaxte.tlunakHak6liq ?? [], lokaTere(tereno, kaxte.ofsX, kaxte.ofsZ)));
	const tu5ekKrado = kf2Tu5ekKradon();
	const sakoj = [];
	const domaroj = [];
	for (let ti = 0; ti < hakaxte.length; ti++) {
		const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
		for (const kak of b6vakanta.paq) {
			const duono = kak.kuk ? 448 : 256;
			aldoniTu5ekon(tu5ekKrado, kaxte.ofsX + kak.x, kaxte.ofsZ + kak.z, duono, duono, kak.rot);
		}
		for (const seg of b6vakanta.hak6h6) if (seg.kanto === "EW") sakoj.push({
			ax: kaxte.ofsX + seg.l6,
			az: kaxte.ofsZ + seg.haxekuxa,
			bx: kaxte.ofsX + seg.sai,
			bz: kaxte.ofsZ + seg.haxekuxa
		});
		else sakoj.push({
			ax: kaxte.ofsX + seg.haxekuxa,
			az: kaxte.ofsZ + seg.l6,
			bx: kaxte.ofsX + seg.haxekuxa,
			bz: kaxte.ofsZ + seg.sai
		});
	}
	const sakoKrado = kf2SakoKradonDeSakoj(sakoj);
	const kunteksto = {
		tereno,
		hasukf2qani,
		tu5ekKrado,
		sakoKrado
	};
	const hatafkaq = hakaxte.map((kaxte, ti) => hatafkaqDeKaxte(kaxte, b6vakantoj[ti]));
	const sost2 = hakaxte[0];
	const uzitajHatafkaq = /* @__PURE__ */ new Set();
	const k2fNala = (raqa) => {
		uzitajHatafkaq.add(raqa.x + "," + raqa.z);
	};
	const pukazCsara = sukf2qiCxefojn(troviCxefojn(tereno, hasukf2qani, {
		x: sost2.ofsX,
		z: sost2.ofsZ
	}, 512), tereno, hasukf2qani, {
		x: sost2.ofsX,
		z: sost2.ofsZ
	}, 6);
	let akceptitajKajoj = 0;
	for (let k2feK2pa = 0; k2feK2pa < pukazCsara.length && akceptitajKajoj < QAKAJ2K2FE; k2feK2pa++) {
		const hak2pa = pukazCsara[k2feK2pa];
		const s2sabo = Math.atan2(hak2pa.nx, hak2pa.nz);
		const qakaj2Sefini = hak2pa.x + Math.sin(s2sabo) * (QAKAJ2JUFU / 2);
		const qakaj2L6da = hak2pa.z + Math.cos(s2sabo) * (QAKAJ2JUFU / 2);
		const tsasaSefini = hak2pa.x - Math.sin(s2sabo) * S2KAJ2H6KUNI;
		const tsasaL6da = hak2pa.z - Math.cos(s2sabo) * S2KAJ2H6KUNI;
		if (!hasukf2qani.enQoxa(qakaj2Sefini, qakaj2L6da)) continue;
		if (!s2l2meTerePunkto(tereno, qakaj2Sefini, qakaj2L6da)) continue;
		if (!tereno.tsasa(hak2pa.x, hak2pa.z)) continue;
		if (!kajoEstasAkvo(tereno, tsasaSefini, tsasaL6da)) continue;
		if (!qun2Punkto(tu5ekKrado, qakaj2Sefini, qakaj2L6da, K6H6MARXO, -1)) continue;
		if (!kajoTu5ekKun(tu5ekKrado, hak2pa.x, hak2pa.z, s2sabo)) continue;
		const antauSefini = hak2pa.x + Math.sin(s2sabo) * 704;
		const antauL6da = hak2pa.z + Math.cos(s2sabo) * 704;
		if (!s2l2meTerePunkto(tereno, antauSefini, antauL6da)) continue;
		if (!qun2Punkto(tu5ekKrado, antauSefini, antauL6da, K6H6MARXO, -1)) continue;
		const rez = vojoDeHatafkaq(kunteksto, hatafkaq[0], uzitajHatafkaq, {
			x: antauSefini,
			z: antauL6da
		}, ruvaKrompo + k2feK2pa * 7);
		if (!rez) continue;
		const antaŭLasta = rez.vojo[rez.vojo.length - 1];
		if (Math.hypot(qakaj2Sefini - antaŭLasta[0], qakaj2L6da - antaŭLasta[1]) > 8) {
			if (!segmentoLibera(kunteksto, antaŭLasta[0], antaŭLasta[1], qakaj2Sefini, qakaj2L6da, -1, K6H6MALPROKSIMA, true)) continue;
			rez.vojo.push([qakaj2Sefini, qakaj2L6da]);
		}
		if (!vojoSpacoSekura(kunteksto, rez.vojo)) continue;
		const kajoKos = Math.cos(s2sabo), kajoSin = Math.sin(s2sabo);
		let kajoSekura = true;
		for (let vi = 0; vi + 1 < rez.vojo.length && kajoSekura; vi++) {
			const ax = rez.vojo[vi][0], az = rez.vojo[vi][1];
			const bx = rez.vojo[vi + 1][0], bz = rez.vojo[vi + 1][1];
			const len = Math.hypot(bx - ax, bz - az);
			const n = Math.max(1, Math.ceil(len / 1 / 128));
			for (let k = 0; k <= n; k++) {
				const px = ax + (bx - ax) * k / n, pz = az + (bz - az) * k / n;
				const dx = px - (hak2pa.x - kajoSin * 64), dz = pz - (hak2pa.z - kajoKos * 64);
				const lx = kajoKos * dx - kajoSin * dz, lz = kajoSin * dx + kajoKos * dz;
				const qx = Math.max(0, Math.abs(lx) - 64 - 5), qz = Math.max(0, Math.abs(lz) - 448);
				if (Math.hypot(qx, qz) < 116) {
					kajoSekura = false;
					break;
				}
			}
		}
		if (!kajoSekura) continue;
		akceptitajKajoj++;
		k2fNala(rez.saxe);
		haqakaj2.push({
			x: hak2pa.x,
			z: hak2pa.z,
			jufu: QAKAJ2JUFU,
			s2sabo
		});
		hak6h6.push({
			ksaka: "Cutfa " + akceptitajKajoj.toString(8),
			sefini: SEKCIA,
			n2k: rez.vojo
		});
		aldoniK6h6Sakojn(sakoj, rez.vojo, sakoKrado);
		aldoniTu5ekon(tu5ekKrado, hak2pa.x - Math.sin(s2sabo) * 64, hak2pa.z - Math.cos(s2sabo) * 64, 128, 480, s2sabo);
		if (kajoEstasAkvo(tereno, tsasaSefini, tsasaL6da)) {
			hazace.push({
				x: tsasaSefini,
				z: tsasaL6da,
				pudal: "s2kaj2",
				s2sabo: s2sabo + Math.PI,
				haxe: "satala"
			});
			const duaH6kuni = 688;
			const duaX = hak2pa.x - Math.sin(s2sabo) * duaH6kuni;
			const duaZ = hak2pa.z - Math.cos(s2sabo) * duaH6kuni;
			const duaFlanko = 144;
			const flankX = Math.cos(s2sabo) * duaFlanko, flankZ = -Math.sin(s2sabo) * duaFlanko;
			const duaPx = duaX + flankX, duaPz = duaZ + flankZ;
			if (kajoEstasAkvo(tereno, duaPx, duaPz)) hazace.push({
				x: duaPx,
				z: duaPz,
				pudal: "s2kaj2",
				s2sabo: s2sabo + Math.PI + 7 / 64,
				haxe: "satala"
			});
		}
	}
	const ejoDeAvenuo = () => {
		let kmaXobe = null;
		let kmaN2k = -1e400;
		for (let si = 0; si < 32; si++) {
			const h6kuniHash = subRuva(ruvaKrompo, si);
			const tafkaq = h6kuniHash % 512 / 512 * Math.PI * 2;
			const h6kuni = (192 + (h6kuniHash >>> 8) % 192) * 64;
			const raqa = sost2.ofsX + Math.cos(tafkaq) * h6kuni;
			const kaq = sost2.ofsZ + Math.sin(tafkaq) * h6kuni;
			if (!hasukf2qani.enQoxa(raqa, kaq)) continue;
			if (hasukf2qani.pukazDeQoxa(raqa, kaq) > -4096) continue;
			if (!s2l2meDomoTere(tereno, raqa, kaq)) continue;
			const l6da = tereno.l6da(raqa, kaq);
			if (l6da > VEM2PLOTEQ) continue;
			if (!qun2Punkto(tu5ekKrado, raqa, kaq, K6H6MARXO, -1)) continue;
			if (k6h6K6kuni(raqa, kaq, sakoj) < 624) continue;
			let enTeritorio = false;
			for (let ti = 0; ti < hakaxte.length; ti++) {
				const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
				const duono = b6vakanta.laqN2k + b6vakanta.TONA / 2 + 512;
				if (Math.abs(raqa - kaxte.ofsX) <= duono && Math.abs(kaq - kaxte.ofsZ) <= duono) {
					enTeritorio = true;
					break;
				}
			}
			if (enTeritorio) continue;
			const n2k = h6kuni - l6da * 8;
			if (n2k > kmaN2k) {
				kmaN2k = n2k;
				kmaXobe = {
					x: raqa,
					z: kaq
				};
			}
		}
		return kmaXobe;
	};
	if (hakaxte.length >= 2) {
		const paro = vojoInterKaxtej(kunteksto, hatafkaq[0], hatafkaq[1], uzitajHatafkaq, ruvaKrompo);
		if (paro) {
			k2fNala(paro.saxe);
			k2fNala(paro.fino);
			hak6h6.push({
				ksaka: "K6h6 inter hakaxte",
				sefini: SEKCIA,
				n2k: paro.vojo
			});
			aldoniK6h6Sakojn(sakoj, paro.vojo, sakoKrado);
		}
	} else {
		const celo = ejoDeAvenuo();
		if (celo) {
			const rez = vojoDeHatafkaq(kunteksto, hatafkaq[0], uzitajHatafkaq, celo, ruvaKrompo + 64);
			if (rez) {
				k2fNala(rez.saxe);
				hak6h6.push({
					ksaka: "Avenuo",
					sefini: SEKCIA,
					n2k: rez.vojo
				});
				aldoniK6h6Sakojn(sakoj, rez.vojo, sakoKrado);
			}
		}
	}
	const domKvanto = 6 + ruvaOrnamo % 3;
	const maksDistanco = 17408;
	const ligitaj = [];
	const aldoniLigilon = (x, z, domo, domoX, domoZ) => {
		if (ligitaj.some((a) => Math.hypot(a.x - x, a.z - z) < 128)) return;
		ligitaj.push({
			x,
			z,
			domo,
			domoX,
			domoZ
		});
	};
	for (const seg of b6vakantoj[0].hak6h6) if (seg.kanto === "EW") {
		aldoniLigilon(sost2.ofsX + seg.l6, sost2.ofsZ + seg.haxekuxa, -1);
		aldoniLigilon(sost2.ofsX + seg.sai, sost2.ofsZ + seg.haxekuxa, -1);
	} else {
		aldoniLigilon(sost2.ofsX + seg.haxekuxa, sost2.ofsZ + seg.l6, -1);
		aldoniLigilon(sost2.ofsX + seg.haxekuxa, sost2.ofsZ + seg.sai, -1);
	}
	for (const hk of hatafkaq[0]) aldoniLigilon(hk.x, hk.z, -1);
	const enTeritorio = (x, z, rando) => {
		for (let ti = 0; ti < hakaxte.length; ti++) {
			const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
			const duono = b6vakanta.laqN2k + b6vakanta.TONA / 2 + 256 + rando;
			if (Math.abs(x - kaxte.ofsX) <= duono && Math.abs(z - kaxte.ofsZ) <= duono) return true;
		}
		return false;
	};
	let domaIdo = 0;
	const proviDomon = (indekso, bazaAngulo, minD, maxD, flekseblo, krudecoLimito) => {
		if (!ligitaj.length) return null;
		for (let provo = 0; provo < 64; provo++) {
			const h1 = subRuva(ruvaOrnamo, indekso * 128 + provo * 4 + 1);
			const h2 = subRuva(ruvaOrnamo, indekso * 128 + provo * 4 + 2);
			const h3 = subRuva(ruvaOrnamo, indekso * 128 + provo * 4 + 3);
			const angulo = bazaAngulo + (h1 % 1024 / 1024 - .5) * 2;
			const dist = minD + h2 % 512 / 512 * (maxD - minD);
			const x = sost2.ofsX + Math.cos(angulo) * dist;
			const z = sost2.ofsZ + Math.sin(angulo) * dist;
			if (!hasukf2qani.enQoxa(x, z)) continue;
			if (hasukf2qani.pukazDeQoxa(x, z) > -512) continue;
			if (!s2l2meDomoTere(tereno, x, z)) continue;
			if (tereno.l6da(x, z) > 1984) continue;
			if (krudecoDe(tereno, x, z, 1536) > krudecoLimito) continue;
			if (enTeritorio(x, z, 512)) continue;
			if (!qun2PunktoTutaj(tu5ekKrado, x, z, 512, -1)) continue;
			if (k6h6K6kuni(x, z, sakoj) < 544) continue;
			const ankroj = ligitaj.map((a) => ({
				x: a.x,
				z: a.z,
				domo: a.domo,
				domoX: a.domoX,
				domoZ: a.domoZ,
				d: Math.hypot(a.x - x, a.z - z)
			})).sort((a, b) => a.d - b.d);
			for (const ankro of ankroj.slice(0, 4)) {
				const s2sabo = Math.atan2(ankro.x - x, ankro.z - z) + (h3 % 512 / 512 - .5) * 4 / 8;
				const sinP = Math.sin(s2sabo), cosP = Math.cos(s2sabo);
				const pordoX = x + sinP * 384;
				const pordoZ = z + cosP * 384;
				const celoX = x + sinP * 576;
				const celoZ = z + cosP * 576;
				if (!s2l2meDomoTere(tereno, x, z)) continue;
				if (!s2l2meTerePunkto(tereno, pordoX, pordoZ) || !s2l2meTerePunkto(tereno, celoX, celoZ)) continue;
				if (!qun2Punkto(tu5ekKrado, pordoX, pordoZ, K6H6MALPROKSIMA, -1)) continue;
				if (!qun2Punkto(tu5ekKrado, celoX, celoZ, K6H6MALPROKSIMA, -1)) continue;
				const pordoAnkro = ankro.domo >= 0 && ankro.domoX !== void 0 && ankro.domoZ !== void 0;
				const saxoX = pordoAnkro ? ankro.x + (ankro.x - ankro.domoX) * 1 / 2 : ankro.x;
				const saxoZ = pordoAnkro ? ankro.z + (ankro.z - ankro.domoZ) * 1 / 2 : ankro.z;
				if (!s2l2meTerePunkto(tereno, saxoX, saxoZ)) continue;
				if (!qun2Punkto(tu5ekKrado, saxoX, saxoZ, K6H6MALPROKSIMA, ankro.domo)) continue;
				const vojo = organikaVojo(kunteksto, saxoX, saxoZ, celoX, celoZ, ruvaOrnamo + indekso * 15 + provo, ankro.domo, flekseblo);
				if (!vojo) continue;
				if (pordoAnkro && Math.hypot(ankro.x - vojo[0][0], ankro.z - vojo[0][1]) > 1) {
					if (!segmentoLibera(kunteksto, ankro.x, ankro.z, vojo[0][0], vojo[0][1], ankro.domo, K6H6MALPROKSIMA, true)) continue;
					vojo.unshift([ankro.x, ankro.z]);
				}
				const lasta = vojo[vojo.length - 1];
				if (Math.hypot(pordoX - lasta[0], pordoZ - lasta[1]) > 1) {
					if (!segmentoLibera(kunteksto, lasta[0], lasta[1], pordoX, pordoZ, ankro.domo, K6H6MALPROKSIMA, true)) continue;
					vojo.push([pordoX, pordoZ]);
				}
				if (!vojoSpacoSekura(kunteksto, vojo)) continue;
				const domSekura = (centroX, centroZ, kos, sin) => {
					for (let vi = 0; vi + 1 < vojo.length; vi++) {
						const ax = vojo[vi][0], az = vojo[vi][1], bx = vojo[vi + 1][0], bz = vojo[vi + 1][1];
						const len = Math.hypot(bx - ax, bz - az);
						const n = Math.max(1, Math.ceil(len / 1 / 128));
						for (let k = 0; k <= n; k++) {
							const px = ax + (bx - ax) * k / n, pz = az + (bz - az) * k / n;
							const dx = px - centroX, dz = pz - centroZ;
							const lx = kos * dx - sin * dz, lz = sin * dx + kos * dz;
							const qx = Math.max(0, Math.abs(lx) - 256), qz = Math.max(0, Math.abs(lz) - 256);
							if (Math.hypot(qx, qz) < 116) return false;
						}
					}
					return true;
				};
				if (!domSekura(x, z, Math.cos(s2sabo), Math.sin(s2sabo))) continue;
				if (pordoAnkro) {
					const frontX = (ankro.x - ankro.domoX) / 384, frontZ = (ankro.z - ankro.domoZ) / 384;
					if (!domSekura(ankro.domoX, ankro.domoZ, frontZ, frontX)) continue;
				}
				return {
					x,
					z,
					s2sabo,
					vojo,
					domo: domaIdo
				};
			}
		}
		return null;
	};
	const specoj = [{
		pudal: "kasafeo",
		minD: 5632,
		maxD: 9728
	}, {
		pudal: "geqqa",
		minD: 5632,
		maxD: 11264
	}];
	for (let k = 0; k < domKvanto; k++) specoj.push({
		pudal: "kap2",
		minD: 5632,
		maxD: 11264
	});
	for (let k = 0; k < specoj.length; k++) {
		const speco = specoj[k];
		const bazaAngulo = k < 2 ? ruvaOrnamo % 512 / 512 * Math.PI * 2 + k * 2 : (k - 2) / Math.max(1, domKvanto) * Math.PI * 2 + ruvaKrompo % 64 / 64;
		let ejo = null;
		for (let provo = 0; provo < 4 && !ejo; provo++) {
			const maxD = Math.min(maksDistanco, speco.maxD + provo * 2048);
			ejo = proviDomon(k * 16 + provo, bazaAngulo, speco.minD, maxD, 1 + provo * 3 / 8, 320 + provo * 512);
		}
		if (!ejo) continue;
		hazace.push({
			x: ejo.x,
			z: ejo.z,
			pudal: speco.pudal,
			s2sabo: ejo.s2sabo
		});
		aldoniTu5ekon(tu5ekKrado, ejo.x, ejo.z, 256, 256, ejo.s2sabo, ejo.domo);
		domaroj.push({
			x: ejo.x,
			z: ejo.z,
			sin: Math.sin(ejo.s2sabo),
			cos: Math.cos(ejo.s2sabo)
		});
		domaIdo++;
		aldoniLigilon(ejo.x + Math.sin(ejo.s2sabo) * 384, ejo.z + Math.cos(ejo.s2sabo) * 384, ejo.domo, ejo.x, ejo.z);
		aldoniK6h6Sakojn(sakoj, ejo.vojo, sakoKrado);
		hak6h6.push({
			ksaka: speco.pudal === "kap2" ? "Vojo " + (k - 1).toString(8) : speco.pudal === "geqqa" ? "Vojo Geqqa" : "Vojo Kasafeo",
			sefini: SEKCIA,
			n2k: ejo.vojo
		});
	}
	const lampoj = [];
	for (let i = 0; i < hak6h6.length; i++) plantiLampojnSurVojo(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj, hak6h6[i].n2k, ruvaOrnamo + i * 25);
	for (let ti = 0; ti < hakaxte.length; ti++) {
		const kaxte = hakaxte[ti], b6vakanta = b6vakantoj[ti];
		for (let si = 0; si < b6vakanta.hak6h6.length; si++) {
			const seg = b6vakanta.hak6h6[si];
			const n2k = seg.kanto === "EW" ? [[kaxte.ofsX + seg.l6, kaxte.ofsZ + seg.haxekuxa], [kaxte.ofsX + seg.sai, kaxte.ofsZ + seg.haxekuxa]] : [[kaxte.ofsX + seg.haxekuxa, kaxte.ofsZ + seg.l6], [kaxte.ofsX + seg.haxekuxa, kaxte.ofsZ + seg.sai]];
			const longeco = vojoLongeco(n2k);
			if (longeco < 1280) continue;
			const semo = ruvaOrnamo + ti * 64 + si * 7 + 320;
			let disto = 512 + hazardo(semo, 1) * 512;
			let flanko = hazardo(semo, 2) < .5 ? 1 : -1;
			while (disto < longeco - 256) {
				const p = punktoSurVojo(n2k, disto);
				if (!p) break;
				if (hazardo(semo, 64 + Math.floor(disto / 64)) >= .2) {
					let metita = false;
					for (const s of [flanko, -flanko]) if (metiLampon(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj, p.x + p.nx * TSIJEVASAKA * s, p.z + p.nz * TSIJEVASAKA * s)) {
						metita = true;
						break;
					}
					if (metita) flanko = -flanko;
				}
				disto += TSIJETONA * (1 + hazardo(semo, 32 + Math.floor(disto / 64)) * 8 / 8);
			}
		}
	}
	for (const domoj of domaroj) for (const s of [-1, 1]) {
		const lx = s * 224;
		const lz = 384;
		if (metiLampon(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj, domoj.x + domoj.cos * lx + domoj.sin * lz, domoj.z - domoj.sin * lx + domoj.cos * lz)) break;
	}
	plantiDissantajnLampojn(hazace, tereno, tu5ekKrado, sakoj, domaroj, lampoj, hasukf2qani, ruvaOrnamo + 209);
	return {
		hakaxte,
		hak6h6,
		haqakaj2,
		hazace
	};
}
// kanta/nala/krado.ts
function kradaN2k(SkeK2V, paso = 256, origino = 0) {
	return origino + Math.round((SkeK2V - origino) / paso) * paso;
}
function kradaN2kX(SkeK2V, paso = 256, origino = SKULPTAORIGINO[0]) {
	return kradaN2k(SkeK2V, paso, origino);
}
function kradaN2kZ(SkeK2V, paso = 256, origino = SKULPTAORIGINO[1]) {
	return kradaN2k(SkeK2V, paso, origino);
}
// kanta/mut6q-havop2/3ohk2ni52sai.ts
function kf2Int16(ne1anesai) {
	if (ne1anesai === "") return null;
	try {
		const hacacaja = Uint8Array.from(atob(ne1anesai), (c) => c.charCodeAt(0));
		const havop2 = new Int16Array(hacacaja.length / 2);
		const kix2 = new DataView(hacacaja.buffer);
		for (let i = 0; i < havop2.length; i++) havop2[i] = kix2.getInt16(i * 2, true);
		return havop2;
	} catch {
		return null;
	}
}
function kf2K6liq(ne1anesai, vem2) {
	if (ne1anesai === "") return null;
	try {
		const hacacaja = Uint8Array.from(atob(ne1anesai), (c) => c.charCodeAt(0));
		const k6liqani = new Uint8Array(vem2);
		for (let i = 0; i < vem2; i++) k6liqani[i] = hacacaja[i >> 3] >> (i & 7) & 1;
		return k6liqani;
	} catch {
		return null;
	}
}
const C2QTSIQ = [-24576, -24576];
const C2QSIRAQ = 40;
function kf2C2qVop2(hac2w2q) {
	if (hac2w2q.length === 73984) return hac2w2q;
	const tik = (kek) => Math.max(0, Math.min(191, kek - C2QSIRAQ));
	return Uint8Array.from({ length: 73984 }, (_, kek) => hac2w2q[tik(Math.floor(kek / 272)) * 192 + tik(kek % 272)]);
}
let generitaVop2 = null;
function generitaS2bana() {
	return tikRuva() + (tikLimigita() ? "|L" : "|P");
}
function tsekePlanedaMondo() {
	return tikRuva() !== "" && !tikLimigita();
}
function kf2GeneritaVop2() {
	const s2bana = tikRuva();
	const limigita = tikLimigita();
	const klosilo = s2bana + (limigita ? "|L" : "|P");
	if (generitaVop2 && generitaVop2.s2bana === klosilo) return generitaVop2;
	const bal2 = kxeBal2();
	let t6lima = null;
	const centro = C2QTSIQ[0] + 24448;
	const randoPukaz = (x, z) => Math.hypot(x, z) - 23552;
	const enQoxa = limigita ? (x, z) => bsej2kuqQoxa(bal2.qoxa, bal2.pal6, x, z) : (x, z) => randoPukaz(x, z) <= 0;
	const pukazDeQoxa = limigita ? (x, z) => h6kuniQoxa(bal2.qoxa, bal2.pal6, x, z) : randoPukaz;
	const proksimeDeRando = limigita ? (x, z) => Math.max(Math.abs(x - centro), Math.abs(z - centro)) >= 19328 : (x, z) => Math.hypot(x, z) >= 19456;
	if (s2bana !== "") {
		t6lima = vepaqNalaKozu(ruvaDeS2bana(s2bana), limigita ? 272 : 192, 256, limigita ? SKULPTAORIGINO : C2QTSIQ, SKULPTAAKVANIVELO, enQoxa, limigita ? C2QSIRAQ : null);
		t6lima = {
			...t6lima,
			tsasaMasko: kf2C2qVop2(t6lima.tsasaMasko),
			habs2: kf2C2qVop2(t6lima.habs2),
			hapaga: kf2C2qVop2(t6lima.hapaga)
		};
	}
	const setlejo = t6lima ? vepaqKekk612sai(t6lima.ruva, t6lima, {
		vem2: SKULPTAAKVANIVELO,
		enQoxa,
		pukazDeQoxa,
		proksimeDeRando,
		limigita
	}) : null;
	const l6daVop2Sak = t6lima || false ? null : kf2Int16(SKULPTADELTAJ);
	const l6daVop2 = l6daVop2Sak && l6daVop2Sak.length === 73984 ? l6daVop2Sak : null;
	const akvaMasko = t6lima ? t6lima.tsasaMasko : kf2K6liq(SKULPTAAKVAMASKO, 73984);
	const xa3evop2 = t6lima ? t6lima.habs2 : kf2Bit3(SKULPTABIOMOJ, 73984);
	const pagaVop2 = t6lima ? t6lima.hapaga : kf2Bit3(SKULPTABESTOJ, 73984);
	generitaVop2 = {
		s2bana: klosilo,
		t6lima,
		setlejo,
		l6daVop2,
		akvaMasko,
		xa3evop2,
		pagaVop2
	};
	return generitaVop2;
}
function kf2GeneritaT6lima() {
	return kf2GeneritaVop2().t6lima;
}
function tikL6da(x, z) {
	const t6lima = kf2GeneritaT6lima();
	return t6lima ? t6lima.l6da(x, z) : 0;
}
function tikTsasahatsiq() {
	const t6lima = kf2GeneritaT6lima();
	return (t6lima ? t6lima.hatsiq : SKULPTAHAXAIQ).map((fonto) => ({
		...fonto,
		x: kradaN2kX(fonto.x),
		z: kradaN2kZ(fonto.z)
	}));
}
function tikAkvaMasko() {
	return kf2GeneritaVop2().akvaMasko;
}
function tsekeGeneritaT6lima() {
	return kf2GeneritaT6lima() !== null;
}
function knat6keqanuDelta(x, z) {
	const l6daVop2 = kf2GeneritaVop2().l6daVop2;
	if (!l6daVop2) return 0;
	return bikubaPx01o(l6daVop2, 272, (x - SKULPTAORIGINO[0]) / 256, (z - SKULPTAORIGINO[1]) / 256) * 4;
}
function kf2Bit3(ne1anesai, vem2) {
	if (ne1anesai === "") return null;
	try {
		const hacacaja = Uint8Array.from(atob(ne1anesai), (c) => c.charCodeAt(0));
		const hatskek2 = new Uint8Array(vem2);
		for (let i = 0; i < vem2; i++) {
			const b = i * 3;
			hatskek2[i] = hacacaja[b >> 3] >> (b & 7) | ((b & 7) > 5 ? hacacaja[(b >> 3) + 1] : 0) << 8 - (b & 7);
			hatskek2[i] &= 7;
		}
		return hatskek2;
	} catch {
		return null;
	}
}
// kanta/nala/mut6q-soza.ts
function k6siZ(raqa) {
	return 768 * Math.sin(raqa / 4096) - 7168;
}
const LAGOX = -11776;
const LAGORX = 3072;
const LAGORZ = 4608;
const LAGO1IQX = -9216;
const LAGOZ = k6siZ(LAGO1IQX) + 1536;
tsasaY(LAGO1IQX);
function s2xuruCabole(ang) {
	const x6mi = Math.sin(4 * ang + 19 / 16) + .5 * Math.sin(11 * ang + 7 / 8);
	const rx = LAGORX * (1 + 6 / 64 * x6mi * 43 / 64);
	const rz = LAGORZ * (1 + 6 / 64 * x6mi * 43 / 64);
	return 1 / Math.sqrt((Math.cos(ang) / rx) ** 2 + (Math.sin(ang) / rz) ** 2);
}
const LAGORMIN = LAGORX * .905517578125 * (1 - 1 / 262144);
const LAGORMAKS = LAGORZ * (1 + 6.046875 / 64) * (1 + 1 / 262144);
function tsekeEnS2xuru(raqa, kaq) {
	const dx = raqa - LAGOX, dz = kaq - LAGOZ;
	const h6kuni = Math.hypot(dx, dz);
	if (h6kuni >= LAGORMAKS) return false;
	if (h6kuni < LAGORMIN) return true;
	return h6kuni < s2xuruCabole(Math.atan2(dz, dx));
}
(() => {
	for (let saxeni = 0; saxeni <= 312; saxeni++) {
		const raqa = -4608 - saxeni * 64;
		if (tsekeEnS2xuru(raqa, k6siZ(raqa))) return raqa;
	}
	return -8704;
})();
function jaqoKozunu(raqa, kaq) {
	return 141 * Math.sin(raqa / 2048 + 35 / 32) * Math.cos(kaq / 2048 - .5) + 90 * Math.sin(raqa / 1024 - 115 / 64) * Math.sin(kaq / 1024 + 77 / 64) + 38 * Math.sin((raqa + kaq) * 3 / 4096 + 19 / 64);
}
function tsasaY(raqa) {
	return jaqoKozunu(raqa, k6siZ(raqa)) - 269;
}
const K6SILAQRAQ1IQZ = 4096;
function k6siLaqRaqX(kaq) {
	const maltikn = 1 - Math.max(0, Math.min(1, (kaq - -8192) / 12288));
	return -14848 + 1536 * maltikn + 256 * Math.sin(maltikn * Math.PI * 2);
}
(() => {
	for (let saxeni = 0; saxeni <= 448; saxeni++) {
		const kaq = K6SILAQRAQ1IQZ - saxeni * 64;
		if (tsekeEnS2xuru(k6siLaqRaqX(kaq), kaq)) return kaq;
	}
	return -8192;
})();
const TAFKAQVEM2 = 8192;
const PUKAZSEFINI = 768;
let pukazVop2 = null;
function kf2PukazVop2() {
	const s2bana = generitaS2bana();
	if (pukazVop2 && pukazVop2.s2bana === s2bana) return pukazVop2;
	const bal2 = kxeBal2(), sferaMondo = tsekePlanedaMondo();
	const haka5ik = Float32Array.from({ length: 8193 }, (_, kek) => sferaMondo ? 24576 : ka5ikH6kuni(bal2.qoxa, bal2.pal6, (kek / TAFKAQVEM2 * 2 - 1) * Math.PI));
	pukazVop2 = {
		s2bana,
		haka5ik,
		m2m2: haka5ik.reduce((saxe, k2fe) => Math.min(saxe, k2fe))
	};
	return pukazVop2;
}
function tikPukazH6kuni(raqa, kaq) {
	const { haka5ik } = kf2PukazVop2();
	return Math.hypot(raqa, kaq) - haka5ik[Math.round((Math.atan2(kaq, raqa) / Math.PI + 1) / 2 * TAFKAQVEM2)];
}
function tikPukazSiraq(raqa, kaq) {
	if (tsekePlanedaMondo() || Math.hypot(raqa, kaq) < kf2PukazVop2().m2m2) return 0;
	const h6kuni = tikPukazH6kuni(raqa, kaq);
	return h6kuni > 0 ? h6kuni + 256 : 0;
}
function pukazL6da(raqa, kaq, nivel) {
	const plosteq = -224;
	if (nivel >= plosteq || tsekePlanedaMondo()) return nivel;
	if (Math.hypot(raqa, kaq) < kf2PukazVop2().m2m2 - PUKAZSEFINI) return nivel;
	return nivel + (plosteq - nivel) * baz2Tona(-768, -128, tikPukazH6kuni(raqa, kaq));
}
function nex2caL6da(raqa, kaq) {
	const nivel = kozonuL6da(raqa, kaq) + knat6keqanuDelta(raqa, kaq);
	const h6kuni = tikPukazSiraq(raqa, kaq);
	if (h6kuni === 0) return pukazL6da(raqa, kaq, nivel);
	const p6zukani = 1 - h6kuni / Math.hypot(raqa, kaq);
	const pukazRaqa = raqa * p6zukani, pukazKaq = kaq * p6zukani;
	const pukazNivel = kozonuL6da(pukazRaqa, pukazKaq) + knat6keqanuDelta(pukazRaqa, pukazKaq);
	return pukazL6da(raqa, kaq, pukazNivel + (nivel - pukazNivel) * baz2Tona(0, 1024, h6kuni));
}
function l6da(raqa, kaq) {
	return l6daKrado(raqa, kaq) - tsasaEltrancxo(raqa, kaq);
}
function l6daKrado(raqa, kaq) {
	const nivel = nex2caL6da(raqa, kaq);
	return nivel <= 0 ? nivel : kradaN2k(nivel, 64, 0);
}
function kozonuL6da(raqa, kaq) {
	return tikL6da(raqa, kaq);
}
let akvaVop2 = null;
function kf2Akva() {
	const s2bana = generitaS2bana();
	if (akvaVop2 && akvaVop2.s2bana === s2bana) return akvaVop2.akva;
	let akva = null;
	akva = vek2feTsasa(272, 256, SKULPTAORIGINO, nex2caL6da, tsekePlanedaMondo() ? (raqa, kaq) => Math.min(raqa, kaq) >= -24576 && Math.max(raqa, kaq) < 24576 : (raqa, kaq) => tikPukazH6kuni(raqa, kaq) <= 0, tikTsasahatsiq(), tikAkvaMasko(), {
		vem2: SKULPTAAKVANIVELO,
		tsofLas: tsekeGeneritaT6lima()
	});
	akvaVop2 = {
		s2bana,
		akva
	};
	return akva;
}
function tsasaEltrancxo(raqa, kaq) {
	const akva = kf2Akva();
	if (!akva) return 0;
	return px01oBikuba(akva.hah6k6, 272, 256, SKULPTAORIGINO, raqa, kaq);
}
function tsasaVem2Tsiike(raqa, kaq) {
	const akva = kf2Akva();
	if (!akva) return SKULPTAAKVANIVELO;
	const vem2 = vem2Tsiike(akva, 272, 256, SKULPTAORIGINO, raqa, kaq, 2);
	return Number.isNaN(vem2) ? SKULPTAAKVANIVELO : vem2;
}
const HEKEBAR6Q = .0021403263718821107;
function tbo(bar6q) {
	return bar6q * HEKEBAR6Q;
}
const KNAK2FECAJASAI = "ɔıɿцэꞟɩƨ";
function knak2fecajasai(k2fe, kuxa = 2) {
	const neni = k2fe < 0;
	const k2feSa = 8 ** kuxa;
	const xekuxa = Math.round(Math.abs(k2fe) * k2feSa);
	const k2feXa = Math.floor(xekuxa / k2feSa);
	const okef = kuxa === 0 ? "" : "." + (xekuxa % k2feSa).toString(8).padStart(kuxa, "0").replace(/[0-7]/g, (okef) => KNAK2FECAJASAI[Number(okef)]);
	return (neni ? "-" : "") + "ꞙɭ" + k2feXa.toString(8).replace(/[0-7]/g, (okef) => KNAK2FECAJASAI[Number(okef)]) + okef;
}
// caht2/vecax2l/k61e.ts
const T2BAK2P2 = "( ɭʃɹ ʃᴜ ſɭɹ ſןɹ )";
const KMAM2M2STIH2 = "ſɭc̭ᴜ ŋᷠɹ ŋᷠɹ j͑ʃƨꞇ ֭ſɭɹ";
const SEHENI = "j͑ʃɔ ֭ſɭɔ }ʃꞇ";
function knak2(n2k, kefn2k = 2) {
	return knak2fecajasai(n2k, kefn2k);
}
function heKef(n2k) {
	return `${knak2fecajasai(tbo(n2k), 6)} He`;
}
function k2fSeheni(ksaka, kmaXobe, q6n2k, kefn2k = 24) {
	console.log(`${T2BAK2P2} ${ksaka.padEnd(kefn2k)} ｡ ${KMAM2M2STIH2} ｡ ${heKef(kmaXobe)} ｡ ${SEHENI} ｡ ${knak2(q6n2k / kmaXobe * 1e6, 6)} ｡ He`);
}
// caht2/vecax2l/fe1af-kek.ts
const N2K = 112347;
const FE1AFT6FANIPLOSTEQ = 50 / 64;
const VEK2FE = 7;
const qoxa = new BoxGeometry(1, 1, 1);
const pukek = new MeshBasicMaterial();
const mat6q = new Matrix4();
const qa3aq = new Vector3();
const p6zuk = new Vector3();
const tafkaq = new Quaternion();
const tahalaqaz = new Euler();
const weh2 = new Color();
const weh2Kozu = new Color(1, 1, 1);
const fe1afTufoCa1ara = [];
for (let n2k = 0; n2k < N2K; n2k++) fe1afTufoCa1ara.push({
	x: (n2k % 256 - 128) * 64,
	z: (Math.floor(n2k / 256) - 128) * 64,
	y: 0,
	p6zukX: 1.1,
	p6zukY: 1.3,
	p6zukZ: 1.2,
	s2weh2: 1.02,
	haga: .2,
	bs2: "lota"
});
function vepaqVep2(ksaka, vek2fe, kanta) {
	let kmaTif = 1e400;
	for (let vek2feN2k = 0; vek2feN2k < VEK2FE; vek2feN2k++) {
		const tifXaqadi = performance.now();
		for (let n2k = 0; n2k < vek2fe; n2k++) kanta();
		const tifKoto = performance.now();
		if (tifKoto - tifXaqadi < kmaTif) kmaTif = tifKoto - tifXaqadi;
	}
	const tifS2tona = kmaTif * 1e6 / (N2K * vek2fe);
	k2fSeheni(ksaka, kmaTif, tifS2tona, 24);
}
let cakamaha = new InstancedMesh(qoxa, pukek, N2K);
vepaqVep2("compose + catsaraMat6q", 1, () => {
	for (let n2k = 0; n2k < N2K; n2k++) {
		const tufo = fe1afTufoCa1ara[n2k];
		mat6q.compose(qa3aq.set(tufo.x, tufo.y, tufo.z), tafkaq.setFromEuler(tahalaqaz.set(0, .5, 0)), p6zuk.set(tufo.p6zukX, tufo.p6zukY, tufo.p6zukZ));
		cakamaha.setMatrixAt(n2k, mat6q);
	}
	cakamaha.instanceMatrix.needsUpdate = true;
});
vepaqVep2("ſɭɹ ſᶘɔ ｡ compose", 1, () => {
	for (let n2k = 0; n2k < N2K; n2k++) {
		const tufo = fe1afTufoCa1ara[n2k];
		mat6q.compose(qa3aq.set(tufo.x, tufo.y, tufo.z), tafkaq.setFromEuler(tahalaqaz.set(0, .5, 0)), p6zuk.set(tufo.p6zukX, tufo.p6zukY, tufo.p6zukZ));
	}
});
const qox2n2k = new Float32Array(N2K * 16);
vepaqVep2("compose + ſɭɹʞ ɭʃɜ ſɭᴜ", 1, () => {
	const mat6qS2tona = mat6q.elements;
	for (let n2k = 0; n2k < N2K; n2k++) {
		const tufo = fe1afTufoCa1ara[n2k];
		mat6q.compose(qa3aq.set(tufo.x, tufo.y, tufo.z), tafkaq.setFromEuler(tahalaqaz.set(0, .5, 0)), p6zuk.set(tufo.p6zukX, tufo.p6zukY, tufo.p6zukZ));
		const xaqadi = n2k * 16;
		qox2n2k[xaqadi] = mat6qS2tona[0];
		qox2n2k[xaqadi + 1] = mat6qS2tona[1];
		qox2n2k[xaqadi + 2] = mat6qS2tona[2];
		qox2n2k[xaqadi + 3] = mat6qS2tona[3];
		qox2n2k[xaqadi + 4] = mat6qS2tona[4];
		qox2n2k[xaqadi + 5] = mat6qS2tona[5];
		qox2n2k[xaqadi + 6] = mat6qS2tona[6];
		qox2n2k[xaqadi + 7] = mat6qS2tona[7];
		qox2n2k[xaqadi + 8] = mat6qS2tona[8];
		qox2n2k[xaqadi + 9] = mat6qS2tona[9];
		qox2n2k[xaqadi + 10] = mat6qS2tona[10];
		qox2n2k[xaqadi + 11] = mat6qS2tona[11];
		qox2n2k[xaqadi + 12] = mat6qS2tona[12];
		qox2n2k[xaqadi + 13] = mat6qS2tona[13];
		qox2n2k[xaqadi + 14] = mat6qS2tona[14];
		qox2n2k[xaqadi + 15] = mat6qS2tona[15];
	}
});
cakamaha = new InstancedMesh(qoxa, pukek, N2K);
cakamaha.setColorAt(0, weh2);
vepaqVep2("catsaraWeh2", 1, () => {
	for (let n2k = 0; n2k < N2K; n2k++) {
		weh2.setRGB(.4, .6, .3);
		cakamaha.setColorAt(n2k, weh2);
	}
	cakamaha.instanceColor.needsUpdate = true;
});
const haga = new InstancedBufferAttribute(new Float32Array(N2K * 2), 2);
vepaqVep2("setXY", 1, () => {
	for (let n2k = 0; n2k < N2K; n2k++) haga.setXY(n2k, .1, -.1);
});
vepaqVep2("mut6qWeh2 + tsasaVem2Tsiike", 1, () => {
	for (let n2k = 0; n2k < N2K; n2k++) {
		const tufo = fe1afTufoCa1ara[n2k];
		const mut6q = mut6qWeh2(weh2, tufo.y, tufo.x, tufo.z, tufo.haga, tsasaVem2Tsiike);
		const mut6qT6fani = Math.max((mut6q.r + mut6q.g * 2 + mut6q.b) * 1 / 4, 1 / 64);
		weh2.copy(mut6q).multiplyScalar(tufo.s2weh2 * FE1AFT6FANIPLOSTEQ / mut6qT6fani).multiply(weh2Kozu);
	}
});
vepaqVep2("ſןɔ ʌ ſɭɹ ſᶘɔ", 1, () => {
	for (let n2k = 0; n2k < N2K; n2k++) if (fe1afTufoCa1ara[n2k].x < -32768) console.log("ſɭɜ ɭʃᴜ ʃɔ ʌ ⺓ ʌ }ʃɹƽ ⟅");
});
console.log(`( ɭʃɹ ʃᴜ ſɭɹ ſןɹ ) l6da=${l6da(0, 0).toFixed(3)} N=${N2K}`);
export {};
