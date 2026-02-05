import { _decorator } from 'cc';
import { MyByteArray } from "../../../../Script/MyByteArray";

export class ProtobufMgr{

    private static instance: ProtobufMgr = null;
    public static getInstance(): ProtobufMgr {
		if (null == this.instance) {
            this.instance = new ProtobufMgr();
		}
		return this.instance;
    }
    
    public getUint8ArrayByMyByte(mybyte:MyByteArray,offset=0):Uint8Array{
        var arrbuf:ArrayBuffer = mybyte.getArrayBuffer();
        var uni2:ArrayBuffer = arrbuf.slice(offset,arrbuf.byteLength);
        var ubuf = new Uint8Array(uni2);
        return ubuf;
    }

    // public getUint8ByArrayBuffer(mt:ArrayBuffer){
        
    // }
}
