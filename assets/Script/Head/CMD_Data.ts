/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { log } from "cc";
import { MyByteArray } from "../MyByteArray";

export class CMD_Data {

	//头部结构和这个一样的
	public wMainCmdID: number;//主命令码	 2字节
	public wSubCmdID: number; //子命令码	 2字节

	public wDataType: number;//数据类型  1字节
	public cbCheckCode: number;//效验字段  1字节
	public wDataSize: number;//数据大小  2字节

	public cbBuffer: MyByteArray;//数据缓冲
	public cbBuffer2: ArrayBuffer;//数据缓冲

	private _bisFirst: boolean;  //1字节

	private _serverID: number = 0;  //游戏serverID（为0则是大厅消息） 1字节

	public constructor(bisFirst: boolean) {
		this._bisFirst = bisFirst;
	}

	//设置命令码
	public SetCmdInfo(MainID: number, SubID: number): void {
		this.wMainCmdID = MainID;
		this.wSubCmdID = SubID;
	}

	//插入消息包
	public PushData(pData: MyByteArray, serverID: number) {
		this.cbBuffer = pData;

		this._serverID = serverID;

		if (null == pData) {
			this.wDataSize = 8 + (this._bisFirst ? 2 : 0) + (serverID > 0 ? 2 : 0);
			return;
		}

		//计算长度
		this.wDataSize = pData.getLength() + 8 + (this._bisFirst ? 2 : 0) + (serverID > 0 ? 2 : 0);
	}

	//插入消息包 new
	public PushData_new(pData: MyByteArray) {
		this.cbBuffer = pData;

		// this._serverID = serverID;

		// if (null == pData) {
		// 	this.wDataSize = 8 + (this._bisFirst ? 2 : 0) + (serverID > 0 ? 2 : 0);
		// 	return;
		// }
		if(pData == null){
			this.wDataSize = 8;
			return
		}
		//计算长度 data+head
		this.wDataSize = pData.getLength() + 8;
	}

	//插入消息包
	public PushProtoData(pData: ArrayBuffer, serverID: number, length: number) {
		this.cbBuffer2 = pData;

		this._serverID = serverID;

		if (null == pData) {
			this.wDataSize = 8 + (this._bisFirst ? 2 : 0) + (serverID > 0 ? 2 : 0);
			return;
		}

		//计算长度
		this.wDataSize = length + 8 + (this._bisFirst ? 2 : 0) + (serverID > 0 ? 2 : 0);
	}




	//将消息包转换为array
	public toByteArray(): ArrayBuffer {
		var myByteArray = new MyByteArray();
		myByteArray.createBuff(this.wDataSize);
		myByteArray.Append_Byte(this.cbCheckCode);
		myByteArray.Append_Byte(this.wDataType);
		myByteArray.Append_UInt16(this.wDataSize);
		myByteArray.Append_UInt16(this.wMainCmdID);
		myByteArray.Append_UInt16(this.wSubCmdID);

		// if (this._bisFirst) {
		// 	myByteArray.Append_UInt16(4);
		// }
		// if (this._serverID > 0) //如果是存在游戏服ID，表示是游戏服消息，加上server
		// {
		// 	myByteArray.Append_UInt16(this._serverID);
		// }
		if (null != this.cbBuffer) {
			myByteArray.Append_Array(this.cbBuffer.getArrayBuffer());
		}

		log("toByteArray-----", myByteArray.getLength());
		//log("toByteArray-----", myByteArray.Pop_UInt16(),myByteArray.Pop_Byte(),myByteArray.Pop_Byte(),myByteArray.Pop_UInt16(),myByteArray.Pop_UInt16());
		myByteArray.encryptBuffer();
		return myByteArray.getArrayBuffer();
	}

		//将消息包转换为array
	public toByteArray2(): ArrayBuffer {
		var myByteArray = new MyByteArray();
		myByteArray.createBuff(this.wDataSize);
		myByteArray.Append_Byte(this.cbCheckCode);
		myByteArray.Append_Byte(this.wDataType);
		myByteArray.Append_UInt16(this.wDataSize);
		myByteArray.Append_UInt16(this.wMainCmdID);
		myByteArray.Append_UInt16(this.wSubCmdID);
		if (this._bisFirst) {
			myByteArray.Append_UInt16(4);
		}
		if (this._serverID > 0) //如果是存在游戏服ID，表示是游戏服消息，加上server
		{
			myByteArray.Append_UInt16(this._serverID);
		}
		if (null != this.cbBuffer2) {
			myByteArray.Append_Array(this.cbBuffer2);
		}
		log("toByteArray-----", myByteArray);

		log("toByteArray-----", myByteArray.getLength());
		//log("toByteArray-----", myByteArray.Pop_UInt16(),myByteArray.Pop_Byte(),myByteArray.Pop_Byte(),myByteArray.Pop_UInt16(),myByteArray.Pop_UInt16());
		log("toByteArray-----", myByteArray.getArrayBuffer());

		return myByteArray.getArrayBuffer();
	}

	public toEncryptByteArray(){
		var myByteArray = new MyByteArray();
		myByteArray.createBuff(this.wDataSize);
		log("[toEncryptByteArray] this.wDataSize", this.wDataSize)
		if(this.wDataSize < 8){
			log("[toEncryptByteArray] too less");
			return;
		}
		// 处理前面 8位
		this.cbCheckCode = 0;
		this.wDataType = 0;

		// 8位head
		myByteArray.Append_Byte(this.cbCheckCode);
		myByteArray.Append_Byte(this.wDataType);
		myByteArray.Append_UInt16(this.wDataSize);

		myByteArray.Append_UInt16(this.wMainCmdID);
		myByteArray.Append_UInt16(this.wSubCmdID);

		if(null != this.cbBuffer){
			myByteArray.Append_Array(this.cbBuffer.getArrayBuffer());
		}
		myByteArray.encryptBuffer();
		
		return myByteArray.getArrayBuffer();
	}

	public toEncryptByteArray1(){
		var myByteArray = new MyByteArray();
		myByteArray.createBuff(this.wDataSize);
		log("[toEncryptByteArray] this.wDataSize", this.wDataSize)
		if(this.wDataSize < 8){
			log("[toEncryptByteArray] too less");
			return;
		}
		// 处理前面 8位
		this.cbCheckCode = 1;
		this.wDataType = 5;

		// 8位head
		myByteArray.Append_Byte(this.cbCheckCode);
		myByteArray.Append_Byte(this.wDataType);
		myByteArray.Append_UInt16(this.wDataSize);

		myByteArray.Append_UInt16(this.wMainCmdID);
		myByteArray.Append_UInt16(this.wSubCmdID);

		if(null != this.cbBuffer){
			myByteArray.Append_Array(this.cbBuffer.getArrayBuffer());
		}

		myByteArray.encryptBuffer1();
		if(this.wMainCmdID == 0 && this.wSubCmdID == 4){
			myByteArray.printBufferInfo()
		}

		return myByteArray.getArrayBuffer();
	}
	// test 先测试个登录命令看看吧
	public toByteArrayNew(){
		var myByteArray = new MyByteArray();
		this.wDataSize = 213 + 8;
		myByteArray.createBuff(this.wDataSize);
		// 处理前面 8位
		this.cbCheckCode = 0;
		this.wDataType = 0;

		myByteArray.Append_Byte(this.cbCheckCode);
		myByteArray.Append_Byte(this.wDataType);
		myByteArray.Append_UInt16(this.wDataSize);

		myByteArray.Append_UInt16(this.wMainCmdID);
		myByteArray.Append_UInt16(this.wSubCmdID);


		// 通过协议获取吧？
		myByteArray.Append_UInt16(101);
		myByteArray.Append_UInt32(101122049);

		// 第 14个字节不对???
		// 23 字节不对
		// 设备类型
		myByteArray.Append_Byte(0x10);

		myByteArray.Append_UInt16(0x0011);
		myByteArray.Append_UInt16(255);

		// 19 + 4
		// 玩家相关信息
		myByteArray.Append_UInt32(591561);
		
		// 24
		myByteArray.Append_String_new("652DDC3CCBA04D60BC28320ACE8DBAE5", 33);
		myByteArray.Append_String_new("", 33);
		myByteArray.Append_String_new("21114B123E2121Eb71363CD1772125", 33);

		// 加密 并返回
		myByteArray.encryptBuffer();
		return myByteArray.getArrayBuffer();
	}


}
