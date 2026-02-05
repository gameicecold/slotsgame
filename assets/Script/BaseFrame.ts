/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { CMD_Data } from "./Head/CMD_Data";
import { MyByteArray } from "./MyByteArray";
import { TcpSocket } from "./TcpSocket";
import { PublicDefine } from "./Model/PublicDefine";
// import { eventObject } from "./Model/EventObject";
import { GlobalUserItem, LogonInfo } from "./Model/GlobalUserItem";
import { ExternalFun } from "./External/ExternalFun";
import { GameFrameEngine } from "./Model/GameFrameEngine";
import SceneManager from "./Model/SceneManager";
import { GlobalLanText } from "../Script/Lan/GlobalLanText";
import { director, log } from "cc";
// import { HeartManager } from "./External/HeartManager";

export class BaseFrame {
	//Socket连接状态定义
	private SocketState_NoConnect: number = 0;  //没有连接
	private SocketState_Connecting: number = 1; //正在连接
	private SocketState_Connected: number = 2;  //已经连接

	private _viewFrame: any;
	private _threadid: number;
	private _callBack: any;
	private _socket: TcpSocket;
	private _isFirst: boolean;

	private _host: string;
	private _port: number;

	private _SocketState: number = this.SocketState_NoConnect;


	private isReConnet = false;


	private reConnetTimes = 30;  //断线重连次数
	private curRoundRobinTimes = 0;
	private maxRoundRobinTimes = 3;

	//实现单例
	//注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
	private static instance: BaseFrame = null;
    /**
     * 获取实例的静态方法实例
     * @return
     *
     */
	public static getInstance(): BaseFrame {
		if (null == this.instance) {
			this.instance = new BaseFrame();
			this.instance._threadid = null;
			this.instance._socket = null;
			this.instance._isFirst = true;
			this.instance._viewFrame = null;
			this.instance._callBack = null;
			this.instance.reConnetTimes = 30;
			// this.instance.curRoundRobinTimes = 0;

			this.instance.onCreateSocket(PublicDefine.LogonAdress, PublicDefine.LogonPort);
		}
		else if (this.instance._socket == null) {
			this.instance._threadid = null;
			this.instance._isFirst = true;
			this.instance._viewFrame = null;
			this.instance._callBack = null;
			this.instance.reConnetTimes = 30;
			// this.instance.curRoundRobinTimes = 0;
			this.instance.onCreateSocket(PublicDefine.LogonAdress, PublicDefine.LogonPort);
		}
		return this.instance;
	}

	public createSocket(){
		this.onCreateSocket(PublicDefine.LogonAdress, PublicDefine.LogonPort);
	}


	public constructor() {

	}

	//构建
	public create(view: any, callback: any) {
		this._viewFrame = view;
		this._threadid = null;
		this._socket = null;
		this._callBack = callback;
		this._isFirst = true;
	}

	public setCallBack(callback: any) {
		this._callBack = callback
	}

	public setViewFrame(viewFrame: any) {
		this._viewFrame = viewFrame
	}

	public getViewFrame(): any {
		return this._viewFrame;
	}

	public isSocketServer(): boolean {
		return this._socket != null;
	}

	public onSocketError(pData: any) {
		console.log("onSocketError");
		// ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("baseFrame_str1"));
		this._socket = null;
		if (this._callBack != null) {
			//判断错误类型
		}
		
		if(GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME){
			GameFrameEngine.getInstance().backToHall()
		}

	}

	public onSocketClose(){
		console.log("[onSocketClose]")
		if(GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME){
			GameFrameEngine.getInstance().backToHall()
		}
	}

	public setreConnetTimes(times: number) {
		this.reConnetTimes = times;
	}

	public getreConnetTimes() {
		return this.reConnetTimes;
	}

	public isSocketConnected(): boolean {
		if(this._socket){
			return this._socket.isConnected();
		}
		return false;
	}

	//启动网络
	public onCreateSocket(host: string, port: number): boolean {
		if(! PublicDefine.isConnectSocket){
			log("[onCreateSocket] set PublicDefine.isConnectSocket true", PublicDefine.isConnectSocket)
			return;
		}
		// host = "127.0.0.1"
		//已存在连接
		if (this._socket != null) {
			log("Socket Connected");
			return false
		}
		SceneManager.getInstance().showWaitLayer();
		//创建连接
		log(`连接服务器:ip${host},port${port}`);
	
		this._host = host;
		this._port = port;
		this._socket = new TcpSocket();
		this._socket.setServiceModule(this);
		this._socket.connect(host, port)
		// for(let i=0;i<=60;i++){
		// 	setTimeout(()=>{
		// 		this._socket.connect(host, port)
		// 	},50*i);
		// 	// this._socket.connect(host, port)
		// }

		this._SocketState = this.SocketState_Connecting;

		return true;
	}

	// 连接socket new
	public onCreateSocketNew(host: string, port: number): boolean {
		// host = "test.lucktp.com"
		//已存在连接
		if (this._socket != null) {
			log("[onCreateSocketNew] socket Connected");
			return false
		}
		SceneManager.isGameLoading = true
		SceneManager.getInstance().showWaitLayer(10);
		//创建连接
		// log(`连接服务器:ip${host},port${port}`);
		log("[onCreateSocketNew] host", host);
		log("[onCreateSocketNew] port", port);

		this._host = host;
		this._port = port;
		this._socket = new TcpSocket();
		this._socket.setServiceModule(this);
		this._socket.connect(host, port)
		// for(let i=0;i<=60;i++){
		// 	setTimeout(()=>{
		// 		this._socket.connect(host, port)
		// 	},50*i);
		// 	// this._socket.connect(host, port)
		// }

		this._SocketState = this.SocketState_Connecting;

		return true;
	}

	//断开socket
	public CloseSocket() {
		log("[CloseSocket]")
		this.stopHeartBeat()
		if (null != this._socket) {
			this._socket.setConnectStatus(WebSocket.CLOSING);
			this._socket.close();
			this._socket = null;
		}
	}

	//主动断线，切后台时调用
	public closeSocketWhenGameHide(): void {
		log("closeSocketWhenGameHide!")
		if (null != this._socket) {
			this.reConnetTimes = 30;
			// this.curRoundRobinTimes = 0;
			this._socket.setConnectStatus(WebSocket.CLOSING);
			this._socket.close();
			log("closeSocketWhenGameHide done!")
		}
	}

	public onReconnect(time = 500) {
		log("onReconnect!")
		SceneManager.getInstance().showWaitLayer();
		window.setTimeout(() => {
			log("onReconnect done!");
			if(!this._socket){
				log("[onReconnect] not found socket")
				return
			}
			if(this._socket.isConnected())
			{
				log("[onReconnect]")
				SceneManager.getInstance().hideWaitLayer();
				return;
			}
			
			// un use may be
			if(this.reConnetTimes == 0 )
			{
				this._socket.setConnectStatus(WebSocket.CLOSING);
				SceneManager.getInstance().hideWaitLayer();
				GlobalUserItem.firstLogon = true;
				GameFrameEngine.getInstance().m_bSendOption = false;
				GameFrameEngine.getInstance().setViewFrame(null);
				director.loadScene("Hall");
				return;
			}
			
			this.reConnetTimes -= 1;
			// this.curRoundRobinTimes++;
			// if(this.curRoundRobinTimes>=this.maxRoundRobinTimes){
			// 	this.curRoundRobinTimes = 0;
			// 	// PublicDefine.setRoundRobinLogic();

			// 	// todo
			// 	this._host = PublicDefine._LogonAdress;
			// 	this._port = PublicDefine._LogonPort;
			// }
			

			if(GameFrameEngine.getInstance().getViewFrame() != null)
			{
				//ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("baseFrame_str2"));
			}
			this._socket.setServiceModule(this);
			// this._isFirst = true;
			this._socket.connect(this._host, this._port);
			this.isReConnet = true;
		}, time);
	}



	/**连接成功 发送编译码*/
	public socketConnectSuccess(): void {
		log("connectHandler: 成功");
		// SceneManager.getInstance().hideWaitLayer();
		if (this._socket.isConnected()) {
			//通用版本登陆标识
			SceneManager.getInstance().showWaitLayer();
			var byte: MyByteArray = new MyByteArray();
			byte.createBuff(128)
			byte.Append_String_new(PublicDefine.CheckCode, 64)
			

			this.SendDataEncrypt(0,2, byte, byte.getLength())

			this._SocketState = this.SocketState_Connected;
			this.reConnetTimes = 30;
			this.curRoundRobinTimes = 0;

			// this.openLogin();
			// HeartManager.getInstance().startPingLogic();

			// test
			// this.SendDataNew()
			// 开启心跳
			this.startHeartBeat();
			// 发送登录游戏
			GameFrameEngine.getInstance().sendLoginGameMsg();
		}
		else {
			log("connectHandler: 连接状态异常");
		}
	}
//这个应该发上面? 先加载后进 不是进后在点击一次才能进入要
	private openLogin(){
		//大厅断线重进
		 if (PublicDefine.LOGON_PLATFROM_NULL != LogonInfo.logonType) {
		 	GameFrameEngine.getInstance().onReconnetLogon();
		 }
		 else {
		 	SceneManager.getInstance().hideWaitLayer();
		 	if(this._viewFrame && this._viewFrame.onConnetSucess)
			{
		 		this._viewFrame.onConnetSucess();
		 	}
		 }
			if(GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_LOGIN){
			SceneManager.getInstance().hideWaitLayer();
			if(this._viewFrame && this._viewFrame.onConnetSucess)
			{
				this._viewFrame.onConnetSucess();
			}
		}else{
			GameFrameEngine.getInstance().onReconnetLogon();
		}
	}

	// 发送数据前加密
	public SendDataEncrypt(wMainCmdID: number, wSubCmdID: number, pData: MyByteArray = null, wDataSize: number = 0){
		if (this._socket == null) {
			log("[SendDataEncrypt] SendCmd m_hSocket == null");
			return;
		}

		var byteBuff:CMD_Data = new CMD_Data(false);
		byteBuff.wMainCmdID = wMainCmdID;
		byteBuff.wSubCmdID = wSubCmdID;
		// 不包括头
		// byteBuff.wDataSize = wDataSize;
		byteBuff.wDataType = 0;
		byteBuff.cbCheckCode = 0;

		byteBuff.PushData_new(pData);
		log("[SendDataEncrypt] 发出-------->主命令：" + wMainCmdID + "  子命令：" + wSubCmdID + "  SendBuffer>>>>>>:" + byteBuff.toByteArray().byteLength + "------>serverID" + GlobalUserItem.nCurrentServerID);

		this._socket.send(byteBuff.toEncryptByteArray());
		return;
	}

	public SendDataEncrypt1(wMainCmdID: number, wSubCmdID: number, pData: MyByteArray = null, wDataSize: number = 0){
		if (this._socket == null) {
			log("[SendDataEncrypt1] SendCmd m_hSocket == null");
			return;
		}

		var byteBuff:CMD_Data = new CMD_Data(false);
		byteBuff.wMainCmdID = wMainCmdID;
		byteBuff.wSubCmdID = wSubCmdID;
		// 不包括头
		// byteBuff.wDataSize = wDataSize;
		byteBuff.wDataType = 2;
		byteBuff.cbCheckCode = 0;

		byteBuff.PushData_new(pData);
		log("[SendDataEncrypt1] 发出-------->主命令：" + wMainCmdID + "  子命令：" + wSubCmdID + "  SendBuffer>>>>>>:" + byteBuff.toByteArray().byteLength + "------>serverID" + GlobalUserItem.nCurrentServerID);

		this._socket.send(byteBuff.toEncryptByteArray1());
		return;
	}

	public SendData(wMainCmdID: number, wSubCmdID: number, pData: MyByteArray = null, wDataSize: number = 0): void {
		if (this._socket == null) {
			log("[SendData] SendCmd m_hSocket == null");
			return;
		}
		// if(wDataSize > game.GLOBALDEF.SOCKET_PACKAGE)//效验大小
		// {
		// 	return false;
		// }

		var buffer: CMD_Data = new CMD_Data(this._isFirst);
		buffer.wMainCmdID = wMainCmdID;
		buffer.wSubCmdID = wSubCmdID;
		buffer.wDataType = 0;
		buffer.cbCheckCode = 0;

		// if (wMainCmdID > 200 && wMainCmdID <= 300) {
		// 	buffer.PushData(pData, GlobalUserItem.nCurrentServerID);
		// }
		// else {
		// 	buffer.PushData(pData, 0);
		// }

		log("[SendData] 发出-------->主命令：" + wMainCmdID + "  子命令：" + wSubCmdID + "  SendBuffer>>>>>>:" + buffer.toByteArray().byteLength + "------>serverID" + GlobalUserItem.nCurrentServerID);

		
		// this._socket.send(buffer.toByteArray());
		this._isFirst = false;
		return;
	}

	public SendData2(wMainCmdID: number, wSubCmdID: number, pData: ArrayBuffer = null, wDataSize: number = 0): void {
		if (this._socket == null) {
			log("SendCmd m_hSocket == null");
			return;
		}

		log( pData);

		// this.SendData(wMainCmdID,wSubCmdID,pData,wDataSize);
		// if(wDataSize > game.GLOBALDEF.SOCKET_PACKAGE)//效验大小
		// {
		// 	return false;
		// }

		var buffer: CMD_Data = new CMD_Data(this._isFirst);
		buffer.wMainCmdID = wMainCmdID;
		buffer.wSubCmdID = wSubCmdID;
		buffer.wDataType = 2;
		buffer.cbCheckCode = 0;
		if (wMainCmdID > 200 && wMainCmdID <= 300) {
			buffer.PushProtoData(pData, GlobalUserItem.nCurrentServerID,wDataSize);
		}
		else {
			buffer.PushProtoData(pData, 0,wDataSize);
		}
		log(" 发出-------->主命令：" + wMainCmdID + "  子命令：" + wSubCmdID + "  SendBuffer>>>>>>:" + buffer.toByteArray().byteLength + "------>serverID" + GlobalUserItem.nCurrentServerID);

		
		this._socket.send(buffer.toByteArray2());
		this._isFirst = false;
		return;
	}

	// 带加密
	public SendDataNew(){
		if (this._socket == null) {
			log("[SendDataNew] SendCmd m_hSocket == null");
			return;
		}
		var buffer: CMD_Data = new CMD_Data(this._isFirst);
		buffer.wMainCmdID = 1;
		buffer.wSubCmdID = 2;
		buffer.wDataType = 0;
		buffer.cbCheckCode = 0;

		log("[SendDataNew] send ok-------------")
		this._socket.send(buffer.toByteArrayNew());
		return
	}



	public SendProtodData(wMainCmdID: number, wSubCmdID: number, pData: Uint8Array = null, wDataSize: number = 0): void {
		if (this._socket == null) {
			log("SendCmd m_hSocket == null");
			return;
		}

		let addtag_buffer = this.protoBufAddtag(pData);

		log(" 发出-------->主命令：" + wMainCmdID + "  子命令：" + wSubCmdID + "  SendBuffer>>>>>>:" + addtag_buffer + "------>serverID" + GlobalUserItem.nCurrentServerID);
		this._socket.send(addtag_buffer.buffer);
		this._isFirst = false;
		return;
	}

	protoBufAddtag(buffer: Uint8Array){
        let addtag_buffer=new Uint8Array(buffer.length);


        return addtag_buffer;
    }
	IntToUint8Array (num: number, Bits: number) :number[]{
        let resArry = [];
        let xresArry = [];
        let binaryStr:string = num.toString(2);
        for(let i=0;i<binaryStr.length;i++)
            resArry.push(parseInt(binaryStr[i]));

        if (Bits) {
            for(let r = resArry.length; r < Bits; r++) {
                resArry.unshift(0);
            }
        }

        let  resArryStr= resArry.join("");
        for(let j=0;j<Bits;j+=8)
            xresArry.push(parseInt(resArryStr.slice(j,j+8),2));

        return xresArry;
    }

	public sendHeadBeat(){
		log("[sendHeadBeat]")
		var result: MyByteArray = new MyByteArray();
		result.createBuff(1);
		result.Append_Byte(1);
		// this.SendDataEncrypt1(0, 4, result,result.getLength())
		this.SendDataEncrypt(0, 4, null, result.getLength())
		// this.SendDataEncrypt1(0, 1, null)
	}

	public m_hearttime = 0;
	private m_heartBeatTimer = null;
	private m_heartBeatTimer1 = null;

	public m_connectNum = 0;
	// add hearts
	public startHeartBeat(){
		// if(this.m_heartBeatTimer || this.m_heartBeatTimer1){
		// 	return
		// }
		// // 5s send once first
		// // BaseFrame.getInstance().sendHeadBeat()

		// this.m_heartBeatTimer = setInterval(()=>{
		// 	BaseFrame.getInstance().sendHeadBeat()
		// }, 5*1000)

		// // check timer

		// this.m_heartBeatTimer1 = setInterval(()=>{
		// 	this.m_hearttime = this.m_hearttime + 1;
		// 	log("[startHeartBeat]", this.m_hearttime)
		// 	if(this.m_hearttime > 5){
		// 		// only game have heart beat
		// 		if(GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME){
		// 			// GameFrameEngine.getInstance().onResetData();
		// 			// BaseFrame.getInstance().onReconnect();
		// 			// SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME, 0);
		// 			if(this.m_connectNum > 5){
		// 				GameFrameEngine.getInstance().backToHall()

		// 			}
		// 		}else{
		// 			// not in game
		// 			// BaseFrame.getInstance().stopHeartBeat()
		// 			if(this.m_heartBeatTimer1){
		// 				clearInterval(this.m_heartBeatTimer1)
		// 				this.m_heartBeatTimer1 = null;
		// 			}

		// 		}
		// 	}
			

		// }, 1000)
	}

	public stopHeartBeat(){
		return
		// this.m_hearttime = 0;
		// if(this.m_heartBeatTimer){
		// 	clearInterval(this.m_heartBeatTimer)
		// 	this.m_heartBeatTimer = null;
		// }

		// if(this.m_heartBeatTimer1){
		// 	clearInterval(this.m_heartBeatTimer1)
		// 	this.m_heartBeatTimer1 = null;
		// }
	}

	public socketMessage(pData: ArrayBuffer,websocket) {
		//解析消息
		var pBuff = new MyByteArray();
		pBuff.createBuff(pData.byteLength);
		pBuff.Append_Array(pData);
		pBuff.setOffset(0);
		pBuff.decryptBuffer();
		// 解密
		// 剔除 前8个字节

		var cbCheckCode = pBuff.Pop_Byte();
		var wDataType = pBuff.Pop_Byte();
		var wDataSize = pBuff.Pop_UInt16();
		var wMainCmdID = pBuff.Pop_UInt16();
		var wSubCmdID = pBuff.Pop_UInt16();

		log("[socketMessage] wMainCmdID", wMainCmdID);
		log("[socketMessage] wSubCmdID", wSubCmdID);
		// if (!(wMainCmdID == 0 && wSubCmdID == 1)) {
			log(" 收到------->主命令：" + wMainCmdID + "  子命令：" + wSubCmdID + "  数据大小：" + wDataSize);
		// }
		this;
		// wMainCmdID  0 是系统消息
		// wSubCmdID  1 是登录消息
		// todo
		// 测试消息 test
		
		if(wMainCmdID == 1){
			// 登录失败
			if(wSubCmdID == 101){
				// let eCode = pBuff.Pop_Int32();
				// let lockKindID = pBuff.Pop_UInt32();
				// let serverid = pBuff.Pop_UInt32();
				// let bMsg = pBuff.Pop_StringNew();

				// log("[socketMessage] login error", eCode);
				// log("[socketMessage] lockKindID", lockKindID);
				// log("[socketMessage] serverid", serverid);
				// log("[socketMessage] bMsg", bMsg);

			}
		}
		//subid  是状态码

		// this.m_hearttime = 0;
		//用常驻节点做消息分发
		ExternalFun.getEventCenter().emit("GameMsg", { MainCmdID: wMainCmdID, SubCmdID: wSubCmdID, Data: pBuff , wso:websocket});
	}
}
