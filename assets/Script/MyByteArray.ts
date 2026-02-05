
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { log } from "cc";

var TWO_PWR_16_DBL = 1 << 16;
var TWO_PWR_24_DBL = 1 << 24;
var TWO_PWR_32_DBL = TWO_PWR_16_DBL * TWO_PWR_16_DBL;

// 加密映射
var g_SendByteMap =
	[
		0x70, 0x2F, 0x40, 0x5F, 0x44, 0x8E, 0x6E, 0x45, 0x7E, 0xAB, 0x2C, 0x1F, 0xB4, 0xAC, 0x9D, 0x91,
		0x0D, 0x36, 0x9B, 0x0B, 0xD4, 0xC4, 0x39, 0x74, 0xBF, 0x23, 0x16, 0x14, 0x06, 0xEB, 0x04, 0x3E,
		0x12, 0x5C, 0x8B, 0xBC, 0x61, 0x63, 0xF6, 0xA5, 0xE1, 0x65, 0xD8, 0xF5, 0x5A, 0x07, 0xF0, 0x13,
		0xF2, 0x20, 0x6B, 0x4A, 0x24, 0x59, 0x89, 0x64, 0xD7, 0x42, 0x6A, 0x5E, 0x3D, 0x0A, 0x77, 0xE0,
		0x80, 0x27, 0xB8, 0xC5, 0x8C, 0x0E, 0xFA, 0x8A, 0xD5, 0x29, 0x56, 0x57, 0x6C, 0x53, 0x67, 0x41,
		0xE8, 0x00, 0x1A, 0xCE, 0x86, 0x83, 0xB0, 0x22, 0x28, 0x4D, 0x3F, 0x26, 0x46, 0x4F, 0x6F, 0x2B,
		0x72, 0x3A, 0xF1, 0x8D, 0x97, 0x95, 0x49, 0x84, 0xE5, 0xE3, 0x79, 0x8F, 0x51, 0x10, 0xA8, 0x82,
		0xC6, 0xDD, 0xFF, 0xFC, 0xE4, 0xCF, 0xB3, 0x09, 0x5D, 0xEA, 0x9C, 0x34, 0xF9, 0x17, 0x9F, 0xDA,
		0x87, 0xF8, 0x15, 0x05, 0x3C, 0xD3, 0xA4, 0x85, 0x2E, 0xFB, 0xEE, 0x47, 0x3B, 0xEF, 0x37, 0x7F,
		0x93, 0xAF, 0x69, 0x0C, 0x71, 0x31, 0xDE, 0x21, 0x75, 0xA0, 0xAA, 0xBA, 0x7C, 0x38, 0x02, 0xB7,
		0x81, 0x01, 0xFD, 0xE7, 0x1D, 0xCC, 0xCD, 0xBD, 0x1B, 0x7A, 0x2A, 0xAD, 0x66, 0xBE, 0x55, 0x33,
		0x03, 0xDB, 0x88, 0xB2, 0x1E, 0x4E, 0xB9, 0xE6, 0xC2, 0xF7, 0xCB, 0x7D, 0xC9, 0x62, 0xC3, 0xA6,
		0xDC, 0xA7, 0x50, 0xB5, 0x4B, 0x94, 0xC0, 0x92, 0x4C, 0x11, 0x5B, 0x78, 0xD9, 0xB1, 0xED, 0x19,
		0xE9, 0xA1, 0x1C, 0xB6, 0x32, 0x99, 0xA3, 0x76, 0x9E, 0x7B, 0x6D, 0x9A, 0x30, 0xD6, 0xA9, 0x25,
		0xC7, 0xAE, 0x96, 0x35, 0xD0, 0xBB, 0xD2, 0xC8, 0xA2, 0x08, 0xF3, 0xD1, 0x73, 0xF4, 0x48, 0x2D,
		0x90, 0xCA, 0xE2, 0x58, 0xC1, 0x18, 0x52, 0xFE, 0xDF, 0x68, 0x98, 0x54, 0xEC, 0x60, 0x43, 0x0F
	];

//解密映射
var g_RecvByteMap =
	[
		0x51, 0xA1, 0x9E, 0xB0, 0x1E, 0x83, 0x1C, 0x2D, 0xE9, 0x77, 0x3D, 0x13, 0x93, 0x10, 0x45, 0xFF,
		0x6D, 0xC9, 0x20, 0x2F, 0x1B, 0x82, 0x1A, 0x7D, 0xF5, 0xCF, 0x52, 0xA8, 0xD2, 0xA4, 0xB4, 0x0B,
		0x31, 0x97, 0x57, 0x19, 0x34, 0xDF, 0x5B, 0x41, 0x58, 0x49, 0xAA, 0x5F, 0x0A, 0xEF, 0x88, 0x01,
		0xDC, 0x95, 0xD4, 0xAF, 0x7B, 0xE3, 0x11, 0x8E, 0x9D, 0x16, 0x61, 0x8C, 0x84, 0x3C, 0x1F, 0x5A,
		0x02, 0x4F, 0x39, 0xFE, 0x04, 0x07, 0x5C, 0x8B, 0xEE, 0x66, 0x33, 0xC4, 0xC8, 0x59, 0xB5, 0x5D,
		0xC2, 0x6C, 0xF6, 0x4D, 0xFB, 0xAE, 0x4A, 0x4B, 0xF3, 0x35, 0x2C, 0xCA, 0x21, 0x78, 0x3B, 0x03,
		0xFD, 0x24, 0xBD, 0x25, 0x37, 0x29, 0xAC, 0x4E, 0xF9, 0x92, 0x3A, 0x32, 0x4C, 0xDA, 0x06, 0x5E,
		0x00, 0x94, 0x60, 0xEC, 0x17, 0x98, 0xD7, 0x3E, 0xCB, 0x6A, 0xA9, 0xD9, 0x9C, 0xBB, 0x08, 0x8F,
		0x40, 0xA0, 0x6F, 0x55, 0x67, 0x87, 0x54, 0x80, 0xB2, 0x36, 0x47, 0x22, 0x44, 0x63, 0x05, 0x6B,
		0xF0, 0x0F, 0xC7, 0x90, 0xC5, 0x65, 0xE2, 0x64, 0xFA, 0xD5, 0xDB, 0x12, 0x7A, 0x0E, 0xD8, 0x7E,
		0x99, 0xD1, 0xE8, 0xD6, 0x86, 0x27, 0xBF, 0xC1, 0x6E, 0xDE, 0x9A, 0x09, 0x0D, 0xAB, 0xE1, 0x91,
		0x56, 0xCD, 0xB3, 0x76, 0x0C, 0xC3, 0xD3, 0x9F, 0x42, 0xB6, 0x9B, 0xE5, 0x23, 0xA7, 0xAD, 0x18,
		0xC6, 0xF4, 0xB8, 0xBE, 0x15, 0x43, 0x70, 0xE0, 0xE7, 0xBC, 0xF1, 0xBA, 0xA5, 0xA6, 0x53, 0x75,
		0xE4, 0xEB, 0xE6, 0x85, 0x14, 0x48, 0xDD, 0x38, 0x2A, 0xCC, 0x7F, 0xB1, 0xC0, 0x71, 0x96, 0xF8,
		0x3F, 0x28, 0xF2, 0x69, 0x74, 0x68, 0xB7, 0xA3, 0x50, 0xD0, 0x79, 0x1D, 0xFC, 0xCE, 0x8A, 0x8D,
		0x2E, 0x62, 0x30, 0xEA, 0xED, 0x2B, 0x26, 0xB9, 0x81, 0x7C, 0x46, 0x89, 0x73, 0xA2, 0xF7, 0x72
	];

export class MyByteArray {
	private bytearray: ArrayBuffer;
	private dataView: DataView;
	private offset: number;

	public constructor() {
	}

	public createBuff(length: number): DataView {
		this.bytearray = new ArrayBuffer(length);
		this.dataView = new DataView(this.bytearray)
		this.offset = 0; //字节数索引,插入和人读取需要重新定义索引

		//校验长度，防止分配失败
		if (this.dataView.byteLength == length) {
			return this.dataView;
		}
		else {
			this.bytearray = null
			this.dataView = null
			return null;
		}
	}

	public getArrayBuffer(): ArrayBuffer {
		return this.dataView.buffer;
	}

	public getLength(): number {
		return this.bytearray ? this.bytearray.byteLength : 0;
	}

	public Append_UnsignedShort(value: number): void   //2字节
	{
		if (this.dataView) {
			this.dataView.setUint16(this.offset, value, true);
			this.offset += 2;
		}
		else {
			log("Append_UnsignedShort error");
		}
	}

	public Append_Byte(value: number): void {
		if (this.dataView) {
			this.dataView.setUint8(this.offset, value);
			this.offset += 1;
		}
		else {
			log("Append_Byte error");
		}
	}

	public Append_Boolean(value: boolean): void {
		if (this.bytearray) {
			this.dataView.setUint8(this.offset, value ? 1 : 0);
			this.offset += 1;
		}
		else {
			log("Append_Boolean error");
		}
	}

	public Append_Int16(value: number): void {
		if (this.dataView) {
			this.dataView.setUint16(this.offset, value, true);
			this.offset += 2;
		}
		else {
			log("Append_Int16 error");
		}
	}

	public Append_UInt16(value: number): void {
		if (this.dataView) {
			this.dataView.setUint16(this.offset, value, true);
			this.offset += 2;
		}
		else {
			log("Append_UInt16 error");
		}
	}

	public Append_UInt16_new(value: number): void {
		if (this.dataView) {
			this.dataView.setUint16(this.offset, value);
			this.offset += 2;
		}
		else {
			log("Append_UInt16 error");
		}
	}

	public Append_Int32(value: number): void {
		if (this.dataView) {
			this.dataView.setInt32(this.offset, value, true);
			this.offset += 4;
		}
		else {
			log("Append_Int32 error");
		}
	}

	public Append_UInt32(value: number): void {
		if (this.dataView) {
			this.dataView.setUint32(this.offset, value, true);
			this.offset += 4;
		}
		else {
			log("Append_UInt32 error");
		}
	}

	public Append_UInt32New(value: number): void {
		if (this.dataView) {
			this.dataView.setUint32(this.offset, value);
			this.offset += 4;
		}
		else {
			log("Append_UInt32New error");
		}
	}

	public Append_Int64(value: number): void {
		if (this.dataView) {
			this.dataView.setFloat64(this.offset, value, true);
			this.offset += 8;
		}
		else {
			log("Append_Int64 error");
		}
	}

	public Append_UInt64(value: number): void {
		if (this.dataView) {
			this.dataView.setFloat64(this.offset, value, true);
			this.offset += 8;
		}
		else {
			log("Append_UInt64 error");
		}
	}

	public Append_Float(value: number): void {
		if (this.dataView) {
			this.dataView.setFloat64(this.offset, value, true);
			this.offset += 8;
		}
		else {
			log("AddJet_Score error");
		}
	}
	//下注专用
	public AddJet_Score(value: number): void {
		// this.Append_LongLong(value * 10000);
		this.Append_Float(value);

	}

	public Append_LongLong(value: number): void {
		if (this.dataView) {
			//this.dataView.setFloat64(this.offset, value, true);
			//需要进行位运算
			var low: number = ((value % TWO_PWR_32_DBL) | 0);
			var high: number = ((value / TWO_PWR_32_DBL) | 0);

			this.Append_Int32(low);
			this.Append_Int32(high);

		}
		else {
			log("Append_UInt64 error");
		}
	}

	public Append_String(value: string, len: number): void {
		if (this.dataView) {
			for (let i = 0; i < len; i++) {
				var stringlen = value.length;
				if (i < stringlen) {
					this.dataView.setUint8(this.offset, value.charCodeAt(i));
				}
				else {
					this.dataView.setUint8(this.offset, 0);
				}

				this.offset += 1;
			}
		}
		else {
			log("Append_String error");
		}
	}

	public static toUtfArray(str) {
		return str.split('').reduce(function (a, c) {
			var code = c.charCodeAt(0);
			// 这里 大小端问题
			a.push(code & 0x0ff);
			a.push(code >> 8);
			return a;
		}, []);
	}

	public static fromUtfArray(a) {
		if (a.length % 2 === 1) {
			a.unshift(0);
		}
		var wa = [], code = 0;
		for (var i = 0; i < a.length; i++) {
			if (i % 2 === 0) {
				code = a[i] << 8;
			} else {
				code |= a[i];
				wa.push(code);
			}
		}
		return wa.map(function (c) {
			return String.fromCharCode(c);
		}).join('');
	}

	public Append_String_new(value: string, len: number): void {
		if (this.dataView) {
			let arr = MyByteArray.toUtfArray(value);
			value = MyByteArray.fromUtfArray(arr);
			len = len * 2;
			for (let i = 0; i < len; i++) {
				var stringlen = arr.length;
				if (i < stringlen) {
					this.dataView.setUint8(this.offset, arr[i]);
				}
				else {
					this.dataView.setUint8(this.offset, 0);
				}

				this.offset += 1;
			}
		}
		else {
			log("Append_String_new error");
		}
	}

	// public Append_String(value: string, len: number): void {
	// 	if (this.dataView) {
	// 		for (let i = 0; i < len; i++) {
	// 			var stringlen = value.length;
	// 			if (i < stringlen) {
	// 				this.dataView.setUint8(this.offset, value.charCodeAt(i));
	// 			}
	// 			else {
	// 				this.dataView.setUint8(this.offset, 0);
	// 			}

	// 			this.offset += 1;
	// 		}
	// 	}
	// 	else {
	// 		log("Append_String error");
	// 	}
	// }

	public Append_Array(value: ArrayBuffer) {
		if (this.dataView) {
			var dataView = new DataView(value)
			for (let i = 0; i < value.byteLength; i++) {
				var byteValue = dataView.getInt8(i);
				this.dataView.setInt8(this.offset, byteValue);

				this.offset += 1;
			}
		}
		else {
			log("Append_Array error");
		}
	}

	public Append_UTF16le(value: string, strLength: number): void {
		var buf = new ArrayBuffer(value.length * 2);
		var bufView = new Uint16Array(buf);
		for (var i = 0, strLen = value.length; i < strLen; i++) {
			bufView[i] = value.charCodeAt(i);
		}
		this.Append_Array(buf);

		for (var i = 0; i < (strLength - value.length) * 2; i++) {
			this.Append_Byte(0);
		}
	}

	public getByteArray(): DataView {
		return this.dataView;
	}

	public Pop_Byte(): number {
		if (this.dataView) {
			let value = this.dataView.getUint8(this.offset);
			this.offset += 1;
			return value;
		}
	}

	public Pop_Byte1(): number {
		if (this.dataView) {
			let value = this.dataView.getInt8(this.offset);
			this.offset += 1;
			return value;
		}
	}

	public Pop_Boolean(): boolean {
		if (this.dataView) {
			let value = this.dataView.getInt8(this.offset);
			this.offset += 1;
			return value == 1 ? true : false;
		}
	}

	public Pop_Int16(): number {
		if (this.dataView) {
			let value = this.dataView.getInt16(this.offset, true);
			this.offset += 2;
			return value;
		}
	}

	public Pop_UInt16(): number {
		if (this.dataView) {
			let value = this.dataView.getUint16(this.offset, true);
			this.offset += 2;
			return value;
		}
	}

	public Pop_Int32(): number {
		if (this.dataView) {
			let value = this.dataView.getInt32(this.offset, true);
			this.offset += 4;
			return value;
		}
	}

	public Pop_UInt32(): number {
		if (this.dataView) {
			let value = this.dataView.getUint32(this.offset, true);
			this.offset += 4;
			return value;
		}
	}

	public Pop_Float(): number {
		if (this.dataView) {
			let value = this.dataView.getFloat32(this.offset, true);
			this.offset += 4;
			return value;
		}
	}

	public Pop_Double(): number {
		if (this.dataView) {
			let value = this.dataView.getFloat64(this.offset, true);
			this.offset += 8;
			return value;
		}
		// if (this.dataView) {
		// 	var low: number = this.dataView.getUint32(this.offset, true);
		// 	this.offset += 4;
		// 	var high: number = this.dataView.getInt32(this.offset, true);
		// 	this.offset += 4;
		// 	return high * TWO_PWR_32_DBL + low;
		// }

		return 0;
	}

	public Pop_Int64(): number {
		if (this.dataView) {
			var low: number = this.dataView.getUint32(this.offset, true);
			this.offset += 4;
			var high: number = this.dataView.getInt32(this.offset, true);
			this.offset += 4;
			return high * TWO_PWR_32_DBL + low;
		}

		return 0;
	}

	public Pop_Score(): number {
		if (this.dataView) {
			var low: number = this.dataView.getUint32(this.offset, true);
			this.offset += 4;
			var high: number = this.dataView.getInt32(this.offset, true);
			this.offset += 4;
			return (high * TWO_PWR_32_DBL + low) / 10000;
		}
		if (this.dataView) {
			let value = this.dataView.getFloat64(this.offset, true);
			this.offset += 8;
			return value;
		}

		return 0;
	}


	public Pop_UInt64(): number {
		if (this.dataView) {
			var low: number = this.dataView.getUint32(this.offset, true);
			this.offset += 4;
			var high: number = this.dataView.getUint32(this.offset, true);
			this.offset += 4;
			return high * TWO_PWR_32_DBL + low;
		}

		return 0;
	}

	public Pop_String(length: number): string {
		if (this.dataView) {
			let buf = this.bytearray.slice(this.offset, this.offset + length * 2)
			const bufView = new Uint16Array(buf);
			const len = bufView.length;
			const bstr = new Array(len);
			for (let i = 0; i < len; i++) {
				// log("Pop_String %s", String.fromCharCode.call(null, bufView[i]));
				if ('\0' == String.fromCharCode.call(null, bufView[i])) {
					break;
				}
				bstr[i] = String.fromCharCode.call(null, bufView[i]);
			}
			this.offset += len * 2;
			return bstr.join('');
		}
	}

	public Pop_StringNew() {
		return this.Pop_String(1024);
	}

	public setOffset(pos: number) {
		this.offset = pos;
	}

	// 将数据解密
	public decryptBuffer() {
		if (!this.dataView) {
			log("[decryptBuffer] error")
			return
		}
		// tcpinfo 占 4个字节
		let maxLenth = this.dataView.byteLength - 4
		if (maxLenth < 0) {
			log("[decryptBuffer] error 1", maxLenth)
			return
		}

		// 开始解密的字节位
		let startIndex = 4;
		let cbCheckCode = 0;

		for (let index = 0; index < maxLenth; index++) {
			let tByte = this.dataView.getUint8(startIndex);
			let retCode = g_RecvByteMap[tByte];
			this.dataView.setUint8(startIndex, retCode);
			cbCheckCode += tByte;
			startIndex += 1;
		}

		// log("")
		return this.dataView;
	}

	// 加密
	public encryptBuffer() {
		if (!this.dataView) {
			log("[encryptBuffer] error")
			return
		}
		// 4 个byte 不需要加密
		// this.dataView.byteLength 数据包的总长度
		let maxLenth = this.dataView.byteLength - 4

		if (maxLenth < 0) {
			// 加密失败
			log("[encryptBuffer] error 1", maxLenth)
			return
		}

		let DK_MAPPED = 0x01
		let startIndex = 4;

		var nCheckCode = 0;
		var MAX_BYTE = 256;
		// log("[encryptBuffer] maxLenth", maxLenth);
		//log("[encryptBuffer] real maxLenth", this.dataView.byteLength);
		for (var i = 0; i < maxLenth; i++) {
			let tmpData = this.dataView.getUint8(startIndex);
			// log("[encryptBuffer1] index", startIndex, tmpData)
			let retData = g_SendByteMap[tmpData];
			this.dataView.setUint8(startIndex, retData);
			nCheckCode = (tmpData + nCheckCode) % MAX_BYTE;
			startIndex += 1;
		}

		this.dataView.setUint8(0, DK_MAPPED);
		this.dataView.setUint8(1, MAX_BYTE - nCheckCode);

		// 输出看看吧 
		// for (let index = 0; index < this.dataView.byteLength; index++) {
		// 	log("[encryptBuffer] index", index, this.dataView.getUint8(index))
		// }
		return this.dataView
	}

	public encryptBuffer1() {
		if (!this.dataView) {
			log("[encryptBuffer] error")
			return
		}
		// 4 个byte 不需要加密
		// this.dataView.byteLength 数据包的总长度
		let maxLenth = this.dataView.byteLength - 4

		if (maxLenth < 0) {
			// 加密失败
			log("[encryptBuffer] error 1", maxLenth)
			return
		}

		let DK_MAPPED = 0x01
		let startIndex = 4;

		var nCheckCode = 0;
		var MAX_BYTE = 256;
		// log("[encryptBuffer] maxLenth", maxLenth);
		//log("[encryptBuffer] real maxLenth", this.dataView.byteLength);
		for (var i = 0; i < maxLenth; i++) {
			let tmpData = this.dataView.getUint8(startIndex);
			// log("[encryptBuffer1] index", startIndex, tmpData)
			let retData = g_SendByteMap[tmpData];
			this.dataView.setUint8(startIndex, retData);
			nCheckCode = (tmpData + nCheckCode) % MAX_BYTE;
			startIndex += 1;
		}

		// this.dataView.setUint8(0, DK_MAPPED);
		// this.dataView.setUint8(1, MAX_BYTE - nCheckCode);

		// 输出看看吧 
		// for (let index = 0; index < this.dataView.byteLength; index++) {
		// 	log("[encryptBuffer] index", index, this.dataView.getUint8(index))
		// }
		return this.dataView
	}

	public printBufferInfo() {
		for (let index = 0; index < this.dataView.byteLength; index++) {
			log("[printBufferInfo] index", index, this.dataView.getUint8(index))
		}
	}
	// 解密 todo/////////////

}
