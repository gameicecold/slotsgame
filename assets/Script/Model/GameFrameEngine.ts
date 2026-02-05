
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { MyByteArray } from "../MyByteArray";
import { BaseFrame } from "../BaseFrame";

import { PublicDefine } from "./PublicDefine";
import { GlobalUserItem, LogonInfo } from "../Model/GlobalUserItem";

import { ExternalFun } from "../External/ExternalFun";
import SceneManager from "./SceneManager";
// import { LogonFrame } from "./LogonFrame";
import { tagPropertyItem } from "../Head/CMD_Property";
import { MultiPlatform } from "../External/MultiPlatform";
// import { GlobalTips } from "../External/GlobalTips";

import { CMD_Define } from "../Head/CMD_Define";
import { tagGameKindItem } from "../Head/CMD_Logon";

import { GlobalLanText } from "../../Script/Lan/GlobalLanText";

import { assetManager, director, log, EventTarget } from "cc";
import { CMD_CS_S_SystemMessage, CMD_GF_C_LockServerID, CMD_GF_S_UserChat, CMD_GF_S_UserExpression, CMD_GR_LogonFailure, CMD_GR_LogonSuccess, CMD_GR_Request_Failure, CMD_GR_S_ChangeSitResult, CMD_GR_S_UseInterProperty, CMD_SC_BlindMobile, CMD_SPreaterRewordResult, CMD_TaskInfo, CMD_TaskResult, tagMobileUserInfoHead, tagMobileUserScore, tagTaskParameter, tagUserStatus, CMD_LoginGameMsg } from "../Head/CMD_GameServer";
import { SceneConst } from "./SceneConst";

// import { publicDecrypt } from "crypto";

export class GameFrameEngine {

        public _kindID = 0
        public _kindVersion = 0


        //是否发送 option 消息
        public m_bSendOption = false

        // 房间信息
        public _wTableCount = 0;
        public _wChairCount = 0;
        public _wServerType = 0;
        public _dwServerRule = 0;
        public _UserList = [];
        public _tableUserList = [];
        public _tableStatus = [];
        public _delayEnter = false;

        public _wTableID = PublicDefine.INVALID_WORD;
        public _wChairID = PublicDefine.INVALID_WORD;
        public _cbTableLock = 0;
        public _cbGameStatus = 0;
        public _cbAllowLookon = 0;
        public bChangeDesk = false;
        public bEnterAntiCheatRoom = false;		//进入防作弊房间
        //GlobalUserItem.bWaitQuit = false ;		//退出等待
        public _tabVoiceMsgQueue = [];
        public _bPlayVoiceRecord = false;
        public _nPlayVoiceId = null;

        public m_Socket: BaseFrame = null;

        public _viewFrame = null

        public _bReconnetPlaying = false;			//断线时是否是游戏状态

        private _changeGameOut = null;			//换桌被踢出房间

        public _wPriTableID = PublicDefine.INVALID_WORD;			//私有房登录桌子ID
        //实现单例
        //注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
        private static instance: GameFrameEngine = null;
        /**
         * 获取实例的静态方法实例
         * @return
         *
         */
        public static getInstance(): GameFrameEngine {
                if (null == this.instance) {
                        this.instance = new GameFrameEngine();
                        this.instance.onInitData()
                }
                return this.instance;
        }

        public constructor() {
        }

        public setViewFrame(viewFrame: any) {
                this._viewFrame = viewFrame
        }

        public getViewFrame(): any {
                return this._viewFrame;
        }

        //初始化数据
        onInitData() {
                //房间信息
                this._wTableCount = 0;
                this._wChairCount = 0;
                this._wServerType = 0;;
                this._dwServerRule = 0;
                this._UserList = [];
                this._tableUserList = [];
                this._tableStatus = [];
                this._delayEnter = false;

                this._wTableID = PublicDefine.INVALID_WORD;
                this._wChairID = PublicDefine.INVALID_WORD;
                this._cbTableLock = 0;
                this._cbGameStatus = 0;
                this._cbAllowLookon = 0;
                this.bChangeDesk = false
                this.bEnterAntiCheatRoom = false;		//进入防作弊房间
                //GlobalUserItem.bWaitQuit = false ;		//退出等待
                this._tabVoiceMsgQueue = [];
                this._bPlayVoiceRecord = false;
                this._nPlayVoiceId = null;

                this._wPriTableID = PublicDefine.INVALID_WORD;


                //self:removeNetQuery()
                this.m_bSendOption = false
                log("m_bSendOption    初始化")

                this.m_Socket = BaseFrame.getInstance();

                ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent_new, this);
        }

        //重置房间数据
        onResetData() {
                log("[onResetData]")
                //房间信息
                this._wTableCount = 0;
                this._wChairCount = 0;
                this._wServerType = 0;;
                this._dwServerRule = 0;
                this._UserList = [];
                this._tableUserList = [];
                this._tableStatus = [];
                this._delayEnter = false;

                this._wTableID = PublicDefine.INVALID_WORD;
                this._wChairID = PublicDefine.INVALID_WORD;
                this._cbTableLock = 0;
                this._cbGameStatus = 0;
                this._cbAllowLookon = 0;
                this.bChangeDesk = false
                this.bEnterAntiCheatRoom = false;		//进入防作弊房间
                this._tabVoiceMsgQueue = [];
                this._bPlayVoiceRecord = false;
                this._nPlayVoiceId = null;

                this._wPriTableID = PublicDefine.INVALID_WORD;

                this.m_bSendOption = false
        }

        //设置游戏ID和版本
        setKindInfo(id, version) {
                this._kindID = id
                this._kindVersion = version
        }

        //设置进入防作弊
        setEnterAntiCheatRoom(bEnter: boolean) {
                this.bEnterAntiCheatRoom = bEnter;
        }
        /**
         * 获取桌子数
         * @returns 桌子数
         */
        GetTableCount() {
                return this._wTableCount
        }

        //获取椅子数
        GetChairCount() {
                return this._wChairCount
        }

        //是否更新大厅游戏币
        IsAllowPlazzScoreChange() {
                log("_wServerType", this._wServerType);
                return (this._wServerType != PublicDefine.GAME_GENRE_SCORE && this._wServerType != PublicDefine.GAME_GENRE_EDUCATE);
        }
        ////////////////////////////////////CS命令//////////////////////////////////
        onTaskLoad() {
                // this.m_Socket.SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_TASK_LOAD_INFO);
        }
        onTaskReward(taksId = 1) {
                // var dataEnter: CMD_TaskReward = new CMD_TaskReward();
                // dataEnter.wTaskID = taksId;
                // this.m_Socket.SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_TASK_TAKE_REWARD, dataEnter.toByteArray(), dataEnter.lDataLenth);
        }
        onSpreaterReword(dwSpreaterID) {
                // var dataEnter: CMD_SpreaterReword = new CMD_SpreaterReword();
                // dataEnter.dwSpreaterID = dwSpreaterID;
                // this.m_Socket.SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_SPREATER_REWORD, dataEnter.toByteArray(), dataEnter.lDataLenth);
        }
        // public sendCSFirstRechargeInfo() {
        // var dataEnter: CMD_FIRSTPAY_CS = new CMD_FIRSTPAY_CS();
        // dataEnter.dwUserID = GlobalUserItem.dwUserID;
        // dataEnter.szChannel = GlobalUserItem.channelCode;
        // var uid = MultiPlatform.getInstance().getUUID();
        // dataEnter.szMachineID = uid;
        // log("sendCSFirstRechargeInfo", JSON.stringify(dataEnter));
        // //this.m_Socket.SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_TASK_TAKE_REWARD, dataEnter.toByteArray(), dataEnter.lDataLenth);
        // BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_QUERY_FRIESTPAY, dataEnter.toByteArray(), dataEnter.lDataLenth);
        // }

        //绑定
        public onSendBindMobile(moblieContent: string, code: string) {
                // var dataEnter: CMD_CS_BindMobile = new CMD_CS_BindMobile();
                // dataEnter.szMobile = moblieContent;
                // dataEnter.szCheckCode = code
                // dataEnter.dwUserID = GlobalUserItem.dwUserID;
                // dataEnter.szChannel = GlobalUserItem.channelCode;
                // var uid = MultiPlatform.getInstance().getUUID();
                // dataEnter.szMachineID = uid;
                // log("onSendBindMobile", JSON.stringify(dataEnter));
                // this.m_Socket.SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_BIND_MOBILE, dataEnter.toByteArray(), dataEnter.lDataLenth);
        }

        /////////////////////////////////////////////////////////////////////////////
        // 登录房间 new
        sendLoginGameMsg() {
                let info: CMD_LoginGameMsg = new CMD_LoginGameMsg();
                info.m_userID = GlobalUserItem.dwUserID;
                info.szDynamicPass = GlobalUserItem.userInfoData.dynamicPass;
                info.m_kindId = GlobalUserItem.gameKindId;
                info.szMachine = MultiPlatform.getInstance().getAndroidID();
                info.m_kindVersion = GlobalUserItem.nClientVersion;

                log("[登录房间] info", info);
                BaseFrame.getInstance().SendDataEncrypt(1, 2, info.toByteArray());
        }


        //发送登录房间
        onLogonRoom(dwKindID: number, wLevel: number, wServerID: number, wServerType) {
                log("发送登录房间");
                // var dataEnter: CMD_Enter_GameServer = new CMD_Enter_GameServer();
                // dataEnter.dwKindID = dwKindID;
                // dataEnter.wSercerLevel = wLevel
                // dataEnter.wServerID = wServerID;
                // dataEnter.wServerType = wServerType;
                // dataEnter.dNodeID = GlobalUserItem.bigFunAppid;
                // this.m_Socket.SendData(CMD_Define.MDM_STATUS_SERVICE, CMD_Define.SUB_CS_C_USER_ENTER_GAME, dataEnter.toByteArray(), dataEnter.lDataLenth);
        }

        //发送登录房间 通过serverID
        onLogonRoomByServerID(wServerID: number) {
                // log("发送登录房间");
                // var dataEnter: CMD_Enter_GameServerByServerID = new CMD_Enter_GameServerByServerID();
                // dataEnter.wServerID = wServerID;

                // this.m_Socket.SendData(CMD_Define.MDM_STATUS_SERVICE, CMD_Define.SUB_CS_C_ENTER_GAME_BY_SERVERID, dataEnter.toByteArray(), dataEnter.lDataLenth);
        }

        sendLoginRoom(roomInfo, showloading = true) {
                // var isgold = GlobalUserItem.nCurrentServerType == PublicDefine.GAME_GENRE_GOLD;
                // //if(0){
                // if (!GlobalUserItem.bGGcheck && LogonInfo.logonType == PublicDefine.PlatformID_VISITOR && isgold) {

                // 	var sp = SceneManager.getInstance().currGameSceneScript;
                // 	sp.visitorTipsLogic();
                // 	SceneManager.getInstance().hideWaitLayer();
                // } else {
                // 	//this.sendLoginRoom();
                // 	GlobalUserItem.addQuickRoom(roomInfo);
                // 	// GlobalUserItem.quickEnterInfo = roomInfo;
                // 	log("发送登录房间 GlobalUserItem.nCurrentKindID, GlobalUserItem.nCurrentServerLevel", GlobalUserItem.nCurrentKindID, GlobalUserItem.nCurrentServerLevel);
                // 	if (0 == GlobalUserItem.nCurrentServerID) {
                // 		GameFrameEngine.getInstance().onLogonRoom(GlobalUserItem.nCurrentKindID, GlobalUserItem.nCurrentServerLevel, GlobalUserItem.nCurrentServerID, GlobalUserItem.nCurrentServerType);
                // 	}
                // 	else {
                // 		GameFrameEngine.getInstance().onLogonRoomByServerID(GlobalUserItem.nCurrentServerID);
                // 		log("nCurrentServerID:", GlobalUserItem.nCurrentServerID);
                // 	}
                // 	SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);
                // }

                //this.sendLoginRoom();
                GlobalUserItem.addQuickRoom(roomInfo);
                // GlobalUserItem.quickEnterInfo = roomInfo;
                log("发送登录房间 GlobalUserItem.nCurrentKindID, GlobalUserItem.nCurrentServerLevel", GlobalUserItem.nCurrentKindID, GlobalUserItem.nCurrentServerLevel);
                if (0 == GlobalUserItem.nCurrentServerID) {
                        GameFrameEngine.getInstance().onLogonRoom(GlobalUserItem.nCurrentKindID, GlobalUserItem.nCurrentServerLevel, GlobalUserItem.nCurrentServerID, GlobalUserItem.nCurrentServerType);
                }
                else {
                        GameFrameEngine.getInstance().onLogonRoomByServerID(GlobalUserItem.nCurrentServerID);
                        log("nCurrentServerID:", GlobalUserItem.nCurrentServerID);
                }

                if (showloading) {
                        SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME);
                }
        }

        onGetGameRecord(mKindID: number) {
                // log("获取游戏路单：", mKindID);

                // let dataRecord: CMD_Get_GameRecord = new CMD_Get_GameRecord();
                // dataRecord.dwKindID = mKindID;
                // this.m_Socket.SendData(CMD_Define.MDM_STATUS_SERVICE, CMD_Define.SUB_CS_C_GET_GAME_RECORD, dataRecord.toByteArray(), dataRecord.lDataLenth);
        }

        // 坐下
        SitDown(table, chair, password = "", dwpasswd = "") {
                log("坐下");
                // if (this._bReconnetPlaying)  //已经是游戏状态，不发坐下
                // {
                // 	log("sitDown2");
                // 	return;
                // }
                // if()

                var result: MyByteArray = new MyByteArray();
                result.createBuff(70);
                result.Append_Int16(table);
                result.Append_Int16(chair); //word

                // result.Append_UTF16le(password, 33);//string   //33
                // result.Append_Int32(dwpasswd);//Dword  //4

                this.m_Socket.SendDataEncrypt(3, CMD_Define.SUB_GR_USER_SITDOWN, result);
        }

        //站起
        StandUp(bForce = 0) {
                log("[StandUp] GameFrameEngine")
                var result: MyByteArray = new MyByteArray();
                result.createBuff(5);

                result.Append_Int16(this.GetTableID()); //word
                result.Append_Int16(this.GetChairID()); //word
                result.Append_Byte(bForce);

                this.m_Socket.SendDataEncrypt(3, 4, result, 5);
        }

        //请求玩家信息
        QueryUserInfo(tableID, chairID) {
                log("[QueryUserInfo] tableID", tableID)
                log("[QueryUserInfo] chairID", chairID)
                var result: MyByteArray = new MyByteArray();
                result.createBuff(4);

                result.Append_Int16(tableID); //word
                result.Append_Int16(chairID); //word

                this.m_Socket.SendDataEncrypt(3, CMD_Define.SUB_GR_USER_CHAIR_INFO_REQ, result, 4);
        }

        //互动道具
        SendInteract(id: number, target: number): void {
                var result: MyByteArray = new MyByteArray();
                result.createBuff(6);

                result.Append_Int32(id);
                result.Append_Int16(target);

                this.m_Socket.SendData(CMD_Define.MDM_GR_USER, CMD_Define.SUB_GR_USER_USE_INTERACT, result, 6);
        }

        //房间人数
        SendGetOnlineCount(wKindID: number, wServerlevel: number, wServerType = 0): void {
                log("房间人数", wKindID, wServerlevel, wServerType)
                var result: MyByteArray = new MyByteArray();
                result.createBuff(8);

                result.Append_Int32(wKindID);
                result.Append_Int16(wServerType);
                result.Append_Int16(wServerlevel);

                this.m_Socket.SendData(CMD_Define.MDM_STATUS_SERVICE, CMD_Define.SUB_CS_C_GET_ONLINE_COUNT, result, 8);
        }

        //查询用户信息
        SendGetUserInfo(): void {
                this.m_Socket.SendData(CMD_Define.MDM_STATUS_SERVICE, CMD_Define.SUB_CS_C_GET_USER_INFO);
        }

        //场景规则
        SendGameOption() {
                if (this.m_bSendOption) {
                        //不重复发送GameOption
                        log("dfsdetrg");
                        return;
                }
                this.m_bSendOption = true;

                var result: MyByteArray = new MyByteArray();
                result.createBuff(9);

                result.Append_Byte(0);
                result.Append_Int32(ExternalFun.VersionValue(6, 7, 0, 1)); //word
                result.Append_Int32(this._kindVersion); //word

                log("[GameFrameEngine] [SendGameOption] 发送游戏配置");
                this.m_Socket.SendDataEncrypt(100, 1, result);
        }

        //发送准备
        sendGameReady(): void {
                // log("发送准备");
                this.m_Socket.SendData(CMD_Define.MDM_GF_FRAME, CMD_Define.SUB_GF_USER_READY);
        }

        //发送用户聊天
        public sendUserChat(wChatLength: number, dwChatColor: number, dwTargetUserID: number, szChatString: string): void {
                // var _data: CMD_GF_C_UserChat = new CMD_GF_C_UserChat();
                // _data.wChatLength = wChatLength;
                // _data.dwChatColor = dwChatColor;
                // _data.dwTargerUserID = dwTargetUserID;
                // _data.szChatString = szChatString;
                // this.m_Socket.SendData(CMD_Define.MDM_GF_FRAME, CMD_Define.SUB_GF_USER_CHAT, _data.toByteArray(), _data.toByteArray().getLength());
        }
        //发送表情
        public sendUserExpression(wExpressionType: number, dwTargetUserID: number): void {
                // log("[sendUserExpression] wExpressionType", wExpressionType);
                // log("[sendUserExpression] dwTargetUserID", dwTargetUserID);
                // var _data: CMD_GF_C_UserExpression = new CMD_GF_C_UserExpression();
                // _data.wItemIndex = wExpressionType;
                // _data.dwTargerUserID = dwTargetUserID;
                // this.m_Socket.SendDataEncrypt(100, CMD_Define.SUB_GF_USER_CHAT, _data.toByteArray(), _data.toByteArray().getLength());
        }

        // 发送 礼物表情
        public sendGiftExpression(gid, userId) {
                // log("[sendGiftExpression] gid", gid)
                // log("[sendGiftExpression] userId", userId)
                // var _data: CMD_GF_C_UserExpression = new CMD_GF_C_UserExpression();
                // _data.wItemIndex = gid;
                // _data.dwTargerUserID = userId;
                // this.m_Socket.SendDataEncrypt(100, CMD_Define.SUB_GF_USER_EXPRESSION, _data.toByteArrayNew(), _data.toByteArrayNew().getLength());
        }

        //发送换桌
        public sendChangeChair(): void {

                log("sendChangeChair", this.bChangeDesk)
                if (this.bChangeDesk) return;

                this.bChangeDesk = true;
                // this.m_Socket.SendData(CMD_Define.MDM_GR_USER, CMD_Define.SUB_GR_USER_CHAIR_REQ);
                this.m_Socket.SendDataEncrypt(3, CMD_Define.SUB_GR_USER_CHAIR_REQ, null, 0)
        }

        //断线重连
        public onReconnetLogon() {
                // GlobalUserItem.isGameReConnet = true;
                // this._bReconnetPlaying = false;
                // log("onReconnetLogon");
                // GlobalUserItem.LoadData();
                // var token = sys.localStorage.getItem('szGameToken');
                // if (token) {

                // 	GlobalUserItem.clearListInof();
                // 	// LogonFrame.getInstance().onTokenLogon(token);
                // 	var machineID = MultiPlatform.getInstance().getUUID();
                // 	log("sdfrfer:", machineID);
                // 	LogonFrame.getInstance().onTokenLogon2(token, machineID);
                // 	return;
                // }

                // if (PublicDefine.PlatformID_ACCOUNT == LogonInfo.logonType) {
                // 	LogonFrame.getInstance().onLogonAccount(LogonInfo.logonMachineID, LogonInfo.logonAccount, LogonInfo.logonPass);
                // }
                // else if (PublicDefine.PlatformID_VISITOR == LogonInfo.logonType) {
                // 	LogonFrame.getInstance().onLogonVistor(LogonInfo.logonMachineID, LogonInfo.logonAccount);
                // }
                // else if (PublicDefine.PlatformID_PHONE == LogonInfo.logonType) {
                // 	LogonFrame.getInstance().onLogonPhone(LogonInfo.logonMachineID, LogonInfo.logonAccount, LogonInfo.checkCode);
                // }
                // else if (PublicDefine.PlatformID_FB == LogonInfo.logonType) {
                // 	LogonFrame.getInstance().onThirdPartyLogin(PublicDefine.PlatformID_FB);
                // } else if (PublicDefine.PlatformID_GG == LogonInfo.logonType) {
                // 	LogonFrame.getInstance().onThirdPartyLogin(PublicDefine.PlatformID_GG);
                // }
        }

        getWserverTypeById(wServerId) {
                for (var i = 0; i < GlobalUserItem.listRoomInfo.length; i++) {
                        if (GlobalUserItem.listRoomInfo[i].wServerID == wServerId) {
                                return GlobalUserItem.listRoomInfo[i].wServerType;
                        }
                }
                return -1;
        }

        relinkGameByInfo(kid, sid) {
                // connect gameServer
                // todo 一些处理吧
                log("[relinkGameByInfo] gameServerAddr", GlobalUserItem.gameServerAddr)
                log("[relinkGameByInfo] gameServerPort", GlobalUserItem.gameServerPort)
                if (GlobalUserItem.gameServerAddr && GlobalUserItem.gameServerPort) {
                        BaseFrame.getInstance().onCreateSocketNew(GlobalUserItem.gameServerAddr, GlobalUserItem.gameServerPort);
                }
        }

        /**
         * 处理游戏状态
         * @param event 
         * @returns 
         */
        onMessageEvent_new(event) {
                let mainId = event.MainCmdID;
                let subId = event.SubCmdID;
                log("=========================[GameFrameEngine] 游戏当前状态", mainId, subId);
                // if (mainId == 0) {
                // 	this._viewFrame.gameSocketMgr.onMessage_new(event);
                // } else

                if (mainId == 1) {  					// 登录消息
                        if (subId == 100) {
                                let ret: CMD_GR_LogonSuccess = new CMD_GR_LogonSuccess();
                                ret.read(event.Data);
                                // log("登录消息", ret);
                                GlobalUserItem.dwUserRight = ret.dwUserRight;
                        } else if (subId == 102) {
                                // todo 登录成功  enter game
                                // event.MainCmdID = CMD_Define.MDM_GR_LOGON;
                                // event.SubCmdID = CMD_Define.SUB_GR_LOGON_FINISH;
                                this.onMessageEvent({
                                        MainCmdID: CMD_Define.MDM_GR_LOGON, SubCmdID: CMD_Define.SUB_GR_LOGON_FINISH, Data: event.Data
                                })
                        } else if (subId == 101) {
                                // 登录失败
                                let pBuff = event.Data;
                                let eCode = pBuff.Pop_Int32();
                                let lockKindID = pBuff.Pop_UInt32();
                                let serverid = pBuff.Pop_UInt32();
                                log("[onMessageEvent_new] eCode", eCode)
                                log("[onMessageEvent_new] lockKindID", lockKindID)
                                log("[onMessageEvent_new] serverid", serverid)
                                if (eCode == 100) {
                                        // 重连进游戏？
                                        // if(null != GameFrameEngine.getInstance().getViewFrame()){

                                        // }else{

                                        // }
                                        GameFrameEngine.getInstance().relinkGameByInfo(lockKindID, serverid);
                                        return
                                }

                                let bMsg = pBuff.Pop_StringNew();
                                if (eCode == 7) {
                                        ExternalFun.getTipLayer().showDoubleBut(bMsg, () => {
                                                ExternalFun.getEventCenter().emit("addCashLayer");
                                        }, 2, null)
                                } else {

                                        ExternalFun.getToastLayer().showToast(2, bMsg);
                                }

                                this.backToHall();
                                // BaseFrame.getInstance().CloseSocket();
                                SceneManager.getInstance().hideWaitLayer();
                        } else if (subId == 200) {
                                // ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("gameFrameEngine_str1"));
                                // BaseFrame.getInstance().CloseSocket();
                                this.backToHall();
                        } else if (subId == 4) {
                                // 收到心跳 todo
                                log("[heart] get")

                        } else if (subId == 2) {
                                // 网络错误
                                // this.backToHall()

                        } else if (subId == 3) {
                                // 服务器 关闭socket
                                // this.backToHall()
                        }
                } else if (mainId == 2) {   		// 配置信息
                        if (subId == 101) {				// 摸牌
                                // unused

                        } else if (subId == 105) {
                                // todo 没啥用
                                let dwSendActionlExpressionPrice = event.Data.Pop_Int64();
                                log("[onMessageEvent_new] dwSendActionlExpressionPrice", dwSendActionlExpressionPrice);
                        } else if (subId == 103) {
                                // 不需要处理
                        }

                } else if (mainId == 3) {  			// 用户信息
                        if (subId == 100) {  			//player enter
                                this.onMessageEvent({
                                        MainCmdID: CMD_Define.MDM_GR_USER, SubCmdID: CMD_Define.SUB_GR_USER_ENTER, Data: event.Data
                                })
                        } else if (subId == 102) {
                                // send sit down back msg
                                // update user status info
                                // bug need fix
                                this.onMessageEvent({
                                        MainCmdID: CMD_Define.MDM_GR_USER, SubCmdID: CMD_Define.SUB_GR_USER_STATUS, Data: event.Data
                                });
                        } else if (subId == 101) {
                                // user score
                                this.onMessageEvent({
                                        MainCmdID: CMD_Define.MDM_GR_USER, SubCmdID: CMD_Define.SUB_GR_USER_SCORE, Data: event.Data
                                });
                        } else if (subId == 103) {


                                GlobalUserItem.dwKindID = 0;
                                GlobalUserItem.dwLockServerID = 0;
                        } else if (subId == 105) {
                                //无用?
                        }

                } else if (mainId == 4) {  			// 桌子状态
                        if (subId == 100) {
                                // unused
                                // 直接自动 坐下
                                GameFrameEngine.getInstance().SitDown(PublicDefine.INVALID_WORD, PublicDefine.INVALID_WORD);
                        } else if (subId == 101) {
                                // refresh table status  已废弃
                        }

                } else if (mainId == 100) {  		// 框架信息
                        if (subId == 100) {
                                this.onSocketFrameEvent(CMD_Define.SUB_GF_GAME_STATUS, event.Data);
                        } else if (subId == 101) {
                                // 游戏的相关基础信息 在这里初始化
                                //包括重连场景信息
                                this.onSocketFrameEvent(CMD_Define.SUB_GF_GAME_SCENE, event.Data);
                        } else if (subId == 11) {
                                // 表情相关 un use maybe
                                this.onSocketFrameEvent(CMD_Define.SUB_GF_USER_EXPRESSION, event.Data);
                        } else if (subId == 10) {
                                // new
                                this.onSocketFrameEvent(CMD_Define.SUB_GF_USER_CHAT, event.Data);
                        }
                } else if (mainId == 200) {  		// game msg

                        if (this._viewFrame && this._viewFrame.gameSocketMgr && this._viewFrame.gameSocketMgr.onMessage_new) {
                                this._viewFrame.gameSocketMgr.onMessage_new(event);
                        }

                } else if (mainId == 5) {
                        // 银行信息？？？ todo
                } else if (mainId == 1000) {
                        // 系统消息？？？
                        if (subId == 1) {
                                //todo ???
                        }
                }



                log("=========================[GameFrameEngine] end");
        }

        /**
         * 消息处理
         * @param event 
         * @returns 
         */
        onMessageEvent(event) {
                log("----------------------------------------------- start")
                if (CMD_Define.MDM_GR_LOGON == event.MainCmdID) //登录消息
                {
                        if (CMD_Define.SUB_GR_LOGON_FINISH == event.SubCmdID) {
                                log("----------------------------------------------- 登录游戏");
                                SceneManager.getInstance().hideWaitLayer();
                                // new  todo
                                log("[SUB_GR_LOGON_FINISH] GlobalUserItem.dwUserID]", GlobalUserItem.dwUserID);
                                let myUserItem = this.GetMeUserItem();
                                if (myUserItem == null) {
                                        log("[CMD_Define.SUB_GR_LOGON_FINISH] " + GlobalLanText.getStr("gameFrameEngine_str2"))
                                        ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("gameFrameEngine_str2"));
                                        return
                                }
                                log("[SUB_GR_LOGON_FINISH] this._wTableID", this._wTableID)
                                // if(this._wTableID != PublicDefine.INVALID_WORD){
                                // todo 处理重连 ???

                                // 进入桌子 还包括 进入游戏

                                // if(this._viewFrame && this._viewFrame.onEnterTable){
                                // 	this._viewFrame.onEnterTable();
                                // }
                                let oldstatus1: tagUserStatus = new tagUserStatus()
                                oldstatus1.wChairID = myUserItem.wChairID;
                                oldstatus1.wTableID = myUserItem.wTableID;
                                oldstatus1.cbUserStatus = myUserItem.cbUserStatus
                                log("[SUB_GR_LOGON_FINISH] oldstatus1", JSON.stringify(oldstatus1))
                                if (oldstatus1.wTableID != PublicDefine.INVALID_WORD && oldstatus1.wChairID != PublicDefine.INVALID_WORD &&
                                        oldstatus1.cbUserStatus > PublicDefine.US_FREE) {
                                        SceneManager.getInstance().hideWaitLayer();
                                        log("[SUB_GR_LOGON_FINISH] connect game GlobalUserItem.bConnectInGame", GlobalUserItem.bConnectInGame)
                                        if (GlobalUserItem.bConnectInGame) {
                                                GlobalUserItem.bConnectInGame = false;
                                                if (GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME) {
                                                        this.m_bSendOption = false;
                                                        GameFrameEngine.getInstance().SendGameOption();
                                                        return
                                                }
                                        }
                                } else {
                                        SceneManager.getInstance().hideWaitLayer();
                                        if (this._viewFrame && this._viewFrame.onExitTable) {
                                                this.bChangeDesk = false
                                                //this._viewFrame.onSitup();
                                                this._viewFrame.onExitTable();

                                                GlobalUserItem.nCurrentServerID = 0;
                                                GlobalUserItem.isGameReConnet = false;
                                                this.setViewFrame(null);

                                                // 关闭socket
                                                BaseFrame.getInstance().CloseSocket();
                                                this._wPriTableID = PublicDefine.INVALID_WORD;
                                                return
                                        }
                                }

                                let bundleName = "";
                                let kindname = "";
                                let kindId = GlobalUserItem.gameKindId;
                                // let gInfo = GlobalUserItem.curGameInfo;
                                this.setKindInfo(kindId, GlobalUserItem.nClientVersion)
                                log("[enterGame] kindId", kindId)
                                kindname = ExternalFun.GetSceneName(kindId)
                                bundleName = ExternalFun.getGname(kindId);
                                if(kindId == 119){
                                        MultiPlatform.getInstance().sendEnterSlotToAj()
                                }
                                log("[enterGame] kindname", kindname)
                                log("[enterGame] bundleName", bundleName)
                                // GlobalUserItem.isGameLogonReConnet = false;

                                assetManager.loadBundle(bundleName, (err, bundle) => {
                                        log("loadBundle", err)
                                        log("loadBundle", bundle)
                                        if (!err) {
                                                SceneManager.getInstance().showWaitLayer();
                                                GlobalUserItem.SCENE_TAG = PublicDefine.SCENE_TAG_GAME;

                                                SceneManager.isGameLoading = false;
                                                SceneManager.getInstance().hideWaitLayer();

                                                SceneManager.getInstance().runGameScene(kindname, "images", bundle, () => {
                                                        SceneConst.SCENE_HALL_CLEAR_DIR.forEach((dP)=>{
                                                                ExternalFun.releaseRes(SceneConst.MAIN_SCENE, dP)
                                                        })
                                                });
                                        }
                                });
                                // }else{
                                // 	// todo
                                // }

                                return
                        }
                        else if (CMD_Define.SUB_GR_LOGON_FAILURE == event.SubCmdID) {
                                log("SUB_GR_LOGON_FAILURE");
                                var pFailure: CMD_GR_LogonFailure = new CMD_GR_LogonFailure();
                                var Failure = pFailure.read(event.Data);

                                GlobalUserItem.nCurrentServerID = 0;
                                log(Failure.szDescribeString + "kind:" + Failure.dwKindID)

                                //金币不够
                                if (!GlobalUserItem.bGGcheck) {
                                        if (Failure.lErrorCode == 1000) {
                                                ExternalFun.getEventCenter().emit("addCashLayer");
                                        } else if (Failure.lErrorCode == 1) {
                                                // ExternalFun.getHallTipLayer().showDoubleBut(Failure.szDescribeString,()=>{
                                                // 	ExternalFun.getEventCenter().emit("addCashLayer");
                                                // },2,null)
                                                ExternalFun.getTipLayer().showDoubleBut(Failure.szDescribeString, () => {
                                                        ExternalFun.getEventCenter().emit("addCashLayer");
                                                }, 2, null)
                                        } else {
                                                ExternalFun.getToastLayer().showToast(2, Failure.szDescribeString);

                                        }
                                } else {
                                        if (Failure.lErrorCode == 1000) {
                                                ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("gameFrameEngine_str3"));
                                        } else {
                                                ExternalFun.getToastLayer().showToast(2, Failure.szDescribeString);
                                        }

                                }
                                SceneManager.getInstance().hideWaitLayer();
                        }
                }
                else if (CMD_Define.MDM_CS_STATUS_TRANSMIT == event.MainCmdID) {
                        if (CMD_Define.SUB_CS_S_GAME_SHUT == event.SubCmdID) {
                                log("SUB_CS_S_GAME_SHUT");
                                assetManager.loadBundle("Hall", (err, bundle) => {
                                        log("loadBundle", err)
                                        log("loadBundle", bundle)
                                        if (!err) {
                                                log("hallbd:", bundle)
                                                SceneManager.getInstance().runScene("Hall", "images", true, true, bundle, () => {
                                                        log("dsfedwewd");
                                                        ExternalFun.getTipLayer().showDoubleBut("network error", () => {

                                                        }, 2);
                                                });

                                        }
                                });
                        }
                }
                else if (CMD_Define.MDM_GR_USER == event.MainCmdID) {
                        if (CMD_Define.SUB_GR_USER_ENTER == event.SubCmdID) {
                                log("-----------------------------------------------玩家进入,处理信息");
                                var userItem: any = null;

                                var pDataBuf: tagMobileUserInfoHead = new tagMobileUserInfoHead();
                                var pData = pDataBuf.read(event.Data);
                                // log("[onMessageEvent] [ user enter] pData", JSON.stringify(pData));
                                userItem = pData;

                                //自己判断
                                var bMySelfInfo: boolean = (pData.dwUserID == GlobalUserItem.dwUserID);

                                log("[SUB_GR_USER_ENTER] pData.dwUserID", pData.dwUserID);
                                log("[SUB_GR_USER_ENTER] GlobalUserItem.dwUserID", GlobalUserItem.dwUserID);
                                log("[SUB_GR_USER_ENTER] bMySelfInfo", bMySelfInfo);
                                // log("[SUB_GR_USER_ENTER] _UserList", this._UserList); // 存入当前玩家
                                // 非法过滤
                                if (null == this._UserList[GlobalUserItem.dwUserID]) {
                                        if (!bMySelfInfo) {
                                                log("还未有自己信息，不处理其他用户信息");
                                                return
                                        }
                                }
                                else {
                                        // log("过滤")
                                        if (bMySelfInfo) {
                                                log("GameFrameEngine:onSocketUserEnter 已有自己信息，不再次处理自己信息");
                                                return
                                        }
                                }

                                // var offset = event.Data.offset;
                                // var datalen = event.Data.getLength();
                                // var tmpSize = 0
                                // var tmpCmd = 0
                                // while (offset < datalen) {
                                // 	tmpSize = event.Data.Pop_UInt16();
                                // 	tmpCmd = event.Data.Pop_UInt16();
                                // 	if (tmpCmd == 0 || tmpSize == 0) {
                                // 		break;
                                // 	}
                                // 	if (tmpCmd == CMD_Define.DTP_GR_NICK_NAME) {
                                // 		userItem.szNickName = event.Data.Pop_String(tmpSize / 2);
                                // 	}
                                // 	else if (tmpCmd == CMD_Define.DTP_GR_UNDER_WRITE) {
                                // 		userItem.szSign = event.Data.Pop_String(tmpSize / 2);
                                // 	}
                                // 	else if (tmpCmd == CMD_Define.DTP_GR_FACE_URL) {
                                // 		userItem.szFaceUrl = event.Data.Pop_String(tmpSize / 2);
                                // 	}

                                // 	else {
                                // 		for (var i = 0; i < tmpSize; i++) {
                                // 			event.Data.Pop_Byte();
                                // 		}
                                // 	}
                                // 	offset = event.Data.offset;
                                // }

                                var bAdded = false;
                                var item = this._UserList[userItem.dwUserID]
                                log("[SUB_GR_USER_ENTER] item", item)
                                if (item) {
                                        log("如果不为空，需要清掉之前的信息")
                                        //记录旧状态
                                        var oldstatus: any = { wTableID: 65535, wChairID: -1, cbUserStatus: -1 };
                                        oldstatus.wTableID = item.wTableID;
                                        oldstatus.wChairID = item.wChairID;
                                        oldstatus.cbUserStatus = item.cbUserStatus;

                                        bAdded = true
                                        //更新信息
                                        item = userItem;

                                        log("[GameFrameEngine:onSocketUserEnter] oldstatus.wTableID", oldstatus.wTableID);
                                        log("[GameFrameEngine:onSocketUserEnter] oldstatus.wChairID", oldstatus.wChairID);
                                        log("[GameFrameEngine:onSocketUserEnter] item.wTableID", item.wTableID);
                                        log("[GameFrameEngine:onSocketUserEnter] item.wChairID", item.wChairID);

                                        if (oldstatus.wTableID != PublicDefine.INVALID_WORD) {
                                                //新旧桌子不同 新旧椅子不同
                                                if ((oldstatus.wTableID != item.wTableID) || (oldstatus.wChairID != item.wChairID)) {
                                                        this.onUpDataTableUser(oldstatus.wTableID, oldstatus.wChairID, null)
                                                }
                                        }
                                }

                                //更新自己信息
                                this._UserList[userItem.dwUserID] = userItem;

                                //记录自己桌椅号
                                log("[SUB_GR_USER_ENTER] userItem.wTableID", userItem.wTableID)
                                if (userItem.dwUserID == GlobalUserItem.dwUserID) {
                                        log("记录自己桌椅号")
                                        this._wTableID = userItem.wTableID
                                        this._wChairID = userItem.wChairID
                                        if (userItem.cbUserStatus == PublicDefine.US_PLAYING) {
                                                log("fdsesdrre2", userItem);
                                                // todo
                                                // this._bReconnetPlaying = true;  //收到自己的状态消息，说明断线前是游戏状态（正常收到不影响，发登录前会设置false）
                                        }
                                        // 胜率吧
                                }

                                log("[GameFrameEngine:onSocketUserEnter] userItem.wTableID", userItem.wTableID)
                                log("[GameFrameEngine:onSocketUserEnter] userItem.wChairID", userItem.wChairID)
                                log("[GameFrameEngine:onSocketUserEnter] userItem.cbUserStatus", userItem.cbUserStatus)

                                if (userItem.wTableID != PublicDefine.INVALID_WORD && userItem.cbUserStatus != PublicDefine.US_LOOKON) {
                                        this.onUpDataTableUser(userItem.wTableID, userItem.wChairID, userItem)

                                        if (this._viewFrame && this._viewFrame.onEventUserEnter) {
                                                // BUG 接受命令点
                                                this._viewFrame.onEventUserEnter(userItem.wTableID, userItem.wChairID, userItem)
                                        }
                                }

                                // ExternalFun.logcat("USER_ENTER_AllInfo:", "");
                                // this.getInfo();
                        }
                        else if (CMD_Define.SUB_GR_USER_INTERACT == event.SubCmdID) {
                                var userInteract: CMD_GR_S_UseInterProperty = new CMD_GR_S_UseInterProperty().read(event.Data);

                                if (GameFrameEngine.getInstance()._viewFrame.onInteract)
                                        GameFrameEngine.getInstance()._viewFrame.onInteract(userInteract);
                        }
                        else if (CMD_Define.SUB_GR_USER_STATUS == event.SubCmdID) {
                                log("-----------------------------------------------用户状态")

                                var pDataStaus: tagUserStatus = new tagUserStatus();
                                var pNewStatus = pDataStaus.read(event.Data);
                                log("SUB_GR_USER_STATUS pNewStatus", pNewStatus);
                                log("SUB_GR_USER_STATUS pDataStaus", JSON.stringify(pDataStaus));
                                //如果是旁观，不处理
                                if (pNewStatus.cbUserStatus == PublicDefine.US_LOOKON) {
                                        return;
                                }

                                //获取自己信息
                                var MyItem = this.GetMeUserItem();
                                log("[SUB_GR_USER_STATUS] MyItem", MyItem)
                                if (!MyItem) {
                                        if (pNewStatus.wTableID != PublicDefine.INVALID_WORD) {
                                                this.QueryUserInfo(pNewStatus.wTableID, pNewStatus.wChairID)
                                                return
                                        } else {
                                                log("SUB_GR_USER_STATUS [relogin] error")
                                                // 关掉socket
                                                // todo
                                                BaseFrame.getInstance().CloseSocket()
                                                if (this._viewFrame && this._viewFrame.onExitTable) {
                                                        this._viewFrame.onExitTable();
                                                        //this._viewFrame.onSitup(pNewStatus);
                                                        GlobalUserItem.nCurrentServerID = 0;
                                                        GlobalUserItem.isGameReConnet = false;
                                                        this.setViewFrame(null);

                                                        // 关闭socket
                                                        // BaseFrame.getInstance().CloseSocket();
                                                        this._wPriTableID = PublicDefine.INVALID_WORD;
                                                }
                                                // 退出游戏
                                                return;
                                        }
                                }

                                //自己判断
                                var bMySelfInfo = (pNewStatus.dwUserID == MyItem.dwUserID);

                                //从列表中查找玩家信息
                                var useritem = this._UserList[pNewStatus.dwUserID];
                                // log("[SUB_GR_USER_STATUS] useritem start", useritem);
                                if (!useritem) {
                                        let uItem: tagUserStatus = new tagUserStatus();
                                        uItem.wTableID = pNewStatus.wTableID;
                                        uItem.dwUserID = pNewStatus.dwUserID;
                                        uItem.wChairID = pNewStatus.wChairID;
                                        uItem.cbUserStatus = pNewStatus.cbUserStatus;
                                        //更新信息
                                        this.onUpDataTableUser(pNewStatus.wTableID, pNewStatus.wChairID, uItem);

                                        if (pNewStatus.wTableID != PublicDefine.INVALID_WORD) {
                                                this.QueryUserInfo(pNewStatus.wTableID, pNewStatus.wChairID)
                                        }
                                        return
                                }

                                // 记录旧状态
                                var oldstatus: any = {};
                                oldstatus.wTableID = useritem.wTableID
                                oldstatus.wChairID = useritem.wChairID
                                oldstatus.cbUserStatus = useritem.cbUserStatus

                                //更新信息
                                useritem.cbUserStatus = pNewStatus.cbUserStatus
                                useritem.wTableID = pNewStatus.wTableID
                                useritem.wChairID = pNewStatus.wChairID

                                log("[SUB_GR_USER_STATUS] oldstatus", JSON.stringify(oldstatus));
                                log("[SUB_GR_USER_STATUS] useritem", JSON.stringify(useritem));

                                if (oldstatus.wTableID != PublicDefine.INVALID_WORD) {
                                        //新旧桌子不同 新旧椅子不同, 删掉旧的状态信息
                                        if ((oldstatus.wTableID != useritem.wTableID) || (oldstatus.wChairID != useritem.wChairID)) {
                                                this.onUpDataTableUser(oldstatus.wTableID, oldstatus.wChairID, null);
                                        }
                                }

                                if (pNewStatus.wTableID != PublicDefine.INVALID_WORD) {
                                        //更新信息
                                        this.onUpDataTableUser(pNewStatus.wTableID, pNewStatus.wChairID, useritem);
                                }

                                //如果是自己，处理自己状态信息
                                if (bMySelfInfo) {
                                        this._wTableID = pNewStatus.wTableID
                                        this._wChairID = pNewStatus.wChairID
                                        log("[SUB_GR_USER_STATUS] [self status]:" + pNewStatus.cbUserStatus);
                                        // log("[SUB_GR_USER_STATUS] [US_PLAYING]:" + PublicDefine.US_PLAYING);

                                        if (pNewStatus.cbUserStatus == PublicDefine.US_PLAYING) {
                                                this._bReconnetPlaying = true;  //收到自己的状态消息，说明断线前是游戏状态（正常收到不影响，发登录前会设置false）
                                        }
                                        else {
                                                this._bReconnetPlaying = false;
                                        }

                                        log("[SUB_GR_USER_STATUS] [US_NULL]:" + PublicDefine.US_NULL);
                                        log("[SUB_GR_USER_STATUS] [US_FREE]:" + PublicDefine.US_FREE);
                                        log("[SUB_GR_USER_STATUS] [oldstatus]:" + oldstatus.cbUserStatus);
                                        log("[SUB_GR_USER_STATUS] [pNewStatus]:" + pNewStatus.cbUserStatus);
                                        // 什么时候状态为null 点站起或是离开房间状态都是free？？？？？？？？？？？？？？？？？？？？？？？？？？？？？
                                        if (pNewStatus.cbUserStatus == PublicDefine.US_NULL) {

                                                // if (pNewStatus.cbUserStatus == PublicDefine.US_OFFLINE) {
                                                // 	GlobalUserItem.dwLastLockRoom = GlobalUserItem.nCurrentServerID;
                                                // }
                                                this.m_bSendOption = false;
                                                log("m_bSendOption    退出房间")
                                                //退出房间
                                                if (this._viewFrame && this._viewFrame.onExitTable) {
                                                        this.bChangeDesk = false
                                                        //this._viewFrame.onSitup();
                                                        this._viewFrame.onExitTable();
                                                        GlobalUserItem.nCurrentServerID = 0;
                                                        GlobalUserItem.isGameReConnet = false;
                                                        this.setViewFrame(null);

                                                        // 关闭socket
                                                        BaseFrame.getInstance().CloseSocket();

                                                        this._wPriTableID = PublicDefine.INVALID_WORD;
                                                }
                                        }
                                        else if (pNewStatus.cbUserStatus == PublicDefine.US_FREE && oldstatus.cbUserStatus >= PublicDefine.US_FREE) {
                                                log("[SUB_GR_USER_STATUS] self status", GlobalUserItem.isGameReConnet, GlobalUserItem.dwLockServerID, this.bChangeDesk);

                                                // todo
                                                if (GlobalUserItem.isGameReConnet || 0 != GlobalUserItem.dwLockServerID || this.bChangeDesk) {
                                                        //如果是游戏断线重连，不退出游戏
                                                        // return;
                                                }
                                                // 换卓

                                                //自己起立
                                                this.m_bSendOption = false;

                                                if (this.bChangeDesk) {
                                                        this.bChangeDesk = false
                                                        this.SendGameOption()
                                                        // clear table info reset data
                                                        return
                                                }

                                                log("[SUB_GR_USER_STATUS] m_bSendOption    自己起立")
                                                if (this._viewFrame && this._viewFrame.onExitTable) {
                                                        //如果不是换桌，退出桌子
                                                        this._viewFrame.onExitTable();
                                                        //this._viewFrame.onSitup(pNewStatus);
                                                        GlobalUserItem.nCurrentServerID = 0;
                                                        GlobalUserItem.isGameReConnet = false;
                                                        this.setViewFrame(null);

                                                        // 关闭socket
                                                        BaseFrame.getInstance().CloseSocket();
                                                        this._wPriTableID = PublicDefine.INVALID_WORD;
                                                }
                                        }
                                        else if (pNewStatus.cbUserStatus > PublicDefine.US_FREE && oldstatus.cbUserStatus < PublicDefine.US_SIT) {
                                                if (this.bChangeDesk) {
                                                        this.bChangeDesk = false
                                                        this.m_bSendOption = false;
                                                }

                                                //自己坐下
                                                if (this._viewFrame && this._viewFrame.onEnterTable) {
                                                        this._viewFrame.onEnterTable();
                                                }
                                                //坐下之后，修改为非断线重连，否则没法退出
                                                GlobalUserItem.isGameReConnet = false;
                                                GlobalUserItem.dwLockServerID = 0;

                                                // 进入游戏场景后 才发送
                                                // this.SendGameOption()
                                                log("[SUB_GR_USER_STATUS] SendGameOption 自己坐下");

                                                if (this._viewFrame && this._viewFrame.onEventUserStatus) {
                                                        this._viewFrame.onEventUserStatus(useritem, pNewStatus, oldstatus);
                                                }
                                        }
                                        // else if (pNewStatus.cbUserStatus != PublicDefine.INVALID_WORD && this.bChangeDesk) {
                                        // 	//换桌
                                        // 	if (this._viewFrame && this._viewFrame.onEnterTable) {
                                        // 		this._viewFrame.onEnterTable();
                                        // 	}
                                        // 	this.SendGameOption()
                                        // 	log("SendGameOption -------------->换桌");
                                        // 	if (this._viewFrame && this._viewFrame.onEventUserStatus) {
                                        // 		this._viewFrame.onEventUserStatus(useritem, pNewStatus, oldstatus);
                                        // 	}
                                        // }
                                        else {
                                                log("[tangligen] [SUB_GR_USER_STATUS] need notice")
                                                if (this._viewFrame && this._viewFrame.onEventUserStatus) {
                                                        this._viewFrame.onEventUserStatus(useritem, pNewStatus, oldstatus);
                                                }
                                        }
                                        this._changeGameOut = null;
                                }
                                else {
                                        //更新用户
                                        if (oldstatus.wTableID != PublicDefine.INVALID_WORD || pNewStatus.wTableID != PublicDefine.INVALID_WORD) {
                                                if (this._viewFrame && this._viewFrame.onEventUserStatus) {
                                                        this._viewFrame.onEventUserStatus(useritem, pNewStatus, oldstatus);
                                                }
                                        }

                                        //删除用户
                                        if (pNewStatus.cbUserStatus == PublicDefine.US_NULL) {
                                                this.onRemoveUser(pNewStatus.dwUserID)
                                        }
                                }
                        }
                        else if (CMD_Define.SUB_GR_USER_SCORE == event.SubCmdID) {

                                var pDataScore: tagMobileUserScore = new tagMobileUserScore();
                                var pScoreInfo = pDataScore.read(event.Data);

                                var item = this._UserList[pScoreInfo.dwUserID]

                                log("SUB_GR_USER_SCORE pScoreInfo", pScoreInfo);
                                // log("userScore1",this._UserList);
                                // log("pScoreInfo",pScoreInfo);
                                // log("item",item);
                                // log("pScoreInfo", pScoreInfo);
                                if (item) {
                                        //更新数据
                                        item.lScore = pScoreInfo.lScore
                                        // item.lGrade = pScoreInfo.lGrade;
                                        // item.dwWinCount = pScoreInfo.dwWinCount
                                        // item.dwLostCount = pScoreInfo.dwLostCount
                                        // item.dwDrawCount = pScoreInfo.dwDrawCount
                                        // item.dwFleeCount = pScoreInfo.dwFleeCount
                                        // item.dwExperience = pScoreInfo.dwExperience
                                        // ExternalFun.logcat("curUserItem", item);
                                        //ExternalFun.logcat("updatesccore",this._UserList);

                                        //自己信息
                                        if (item.dwUserID == GlobalUserItem.dwUserID) {
                                                GlobalUserItem.lUserScore = item.lScore
                                                log("SUB_GR_USER_SCORE-------------->", item.lScore);
                                                if (GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_HALL) {
                                                        ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
                                                } else {
                                                        setTimeout(() => {
                                                                ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH2");
                                                        }, 1000);
                                                }
                                        }

                                        //通知更新界面
                                        if (this._wTableID != PublicDefine.INVALID_WORD && this._viewFrame && this._viewFrame.onEventUserScore) {
                                                this._viewFrame.onEventUserScore(item)
                                        }

                                        ExternalFun.getEventCenter().emit("UPDATE_SCORE");
                                        // ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
                                        log("USER_SCORE_AllInfo:", "");
                                        this.getInfo();
                                }
                        }
                        else if (CMD_Define.SUB_GR_USER_CHANGESIT == event.SubCmdID) {
                                var pReqCGsit: CMD_GR_S_ChangeSitResult = new CMD_GR_S_ChangeSitResult();
                                let reault = pReqCGsit.read(event.Data);

                                log("SUB_GR_USER_CHANGESIT")

                                log("SUB_GR_USER_CHANGESIT", reault.cbSucess)
                                if (reault.cbSucess == 1) {
                                        //通知更新界面
                                        if (this._viewFrame.cleanGame) {
                                                this._viewFrame.cleanGame()
                                        }
                                        // GameFrameEngine.getInstance().getEventCenter().emit("GAMESCREEN")
                                        // ExternalFun.getEventCenter().emit("GAMESCREEN");
                                } else {
                                        GameFrameEngine.getInstance().bChangeDesk = false;
                                }

                        }
                        else if (CMD_Define.SUB_GR_REQ_FAILURE == event.SubCmdID) {
                                log("SUB_GR_REQ_FAILURE")
                                var pReqFail: CMD_GR_Request_Failure = new CMD_GR_Request_Failure();
                                var pFailInfo = pReqFail.read(event.Data);
                                // this._changeGameOut = pFailInfo.szDescribeString
                                GlobalUserItem.bOpenDoubleRecharege = 1
                                GlobalUserItem.changeGameOutInfo = pFailInfo.szDescribeString;
                                ExternalFun.getToastLayer().showToast(2, pFailInfo.szDescribeString);
                        }
                }
                else if (CMD_Define.MDM_GF_FRAME == event.MainCmdID) {
                        this.onSocketFrameEvent(event.SubCmdID, event.Data);
                }
                else if (CMD_Define.MDM_GF_GAME == event.MainCmdID) {
                        if (this._viewFrame && this._viewFrame.gameSocketMgr)
                                this._viewFrame.gameSocketMgr.onMessage(event);
                }
                else if (CMD_Define.MDM_CM_SYSTEM == event.MainCmdID) {
                        log("wefedws:" + CMD_Define.SUB_CM_SYSTEM_MESSAGE)
                        if (CMD_Define.SUB_CM_SYSTEM_MESSAGE == event.SubCmdID) {

                                if (event.wso._opensocketId == GlobalUserItem._opensocketId) {
                                        //主要处理同账号多地方登陆
                                        var pSysMsg: CMD_CS_S_SystemMessage = new CMD_CS_S_SystemMessage();
                                        var msgInfo = pSysMsg.read(event.Data);
                                        log(msgInfo.szContent);
                                        if (0 != (PublicDefine.SMT_CLOSE_LINK & msgInfo.wType)) {
                                        }
                                        BaseFrame.getInstance().CloseSocket();
                                        director.loadScene("LogonLayer");
                                        GlobalUserItem.resttData();
                                        ExternalFun.getToastLayer().showToast(2, msgInfo.szContent);
                                }
                        }
                }
                // else if (CMD_Define.MDM_CS_ERROR == event.MainCmdID) {
                // 	if (CMD_Define.SUB_CS_C_SEND_ERROR_INFO == event.SubCmdID) {
                // 		//主要处理同账号多地方登陆
                // 		SceneManager.getInstance().hideWaitLayer();
                // 		var pErrMsg: CMD_Error_Info = new CMD_Error_Info();
                // 		var errInfo = pErrMsg.read(event.Data);
                // 		log("SUB_CS_C_SEND_ERROR_INFO",errInfo);
                // 		if(pErrMsg.dwErrorCode == 100){
                // 			BaseFrame.getInstance().CloseSocket();
                // 			var token = sys.localStorage.getItem('szGameToken');
                // 			if (token) {
                // 				//暂时这么做
                // 				log("loginToken", token);
                // 				MultiPlatform.getInstance().tokenLogin_BigFun(token);
                // 			}
                // 		}else{
                // 			if ("" != errInfo.seDes) {
                // 				ExternalFun.getToastLayer().showToast(2, errInfo.seDes);
                // 			}
                // 		}
                // 	}
                // } 
                else if (CMD_Define.MDM_GR_CONFIG == event.MainCmdID) {		// 配置信息
                        // if (CMD_Define.SUB_GR_CONFIG_SERVER == event.SubCmdID) {
                        // 	//房间配置信息
                        // 	log("SUB_GR_CONFIG_SERVER");
                        // 	//this.onResetData();
                        // 	let pinfo: CMD_GR_ConfigServer = new CMD_GR_ConfigServer();
                        // 	let info = pinfo.read(event.Data);
                        // 	log("SUB_GR_CONFIG_SERVER", info);
                        // 	this._wServerType = info.wServerType;
                        // }
                } else if (CMD_Define.MDM_GR_MATCH == event.MainCmdID) {		// 比赛
                        log("MDM_GR_MATCH");
                        this.onMatchEvent(event.SubCmdID, event.Data);
                } else if (CMD_Define.MDM_LOGIC_SERVER == event.MainCmdID) {
                        log("MDM_LOGIC_SERVER 222");
                        if (CMD_Define.SUB_TASK_INFO_RESULT == event.SubCmdID) {
                                log("SUB_TASK_INFO_RESULT:");
                                var pDataBuff: CMD_TaskInfo = new CMD_TaskInfo();
                                var pInfo = pDataBuff.read(event.Data);
                                var ItemNum = pInfo.wTaskCount;
                                var arr = [];
                                for (var i = 0; i < ItemNum; i++) {
                                        let pinfo: tagTaskParameter = new tagTaskParameter();
                                        let info = pinfo.read(event.Data);
                                        arr.push(info);
                                }
                                log("info", arr);
                                ExternalFun.getEventCenter().emit("TASK_INFO_RESULT", arr);

                        } else if (CMD_Define.SUB_TASK_REWARD_RESULT == event.SubCmdID) {
                                let pinfo: CMD_TaskResult = new CMD_TaskResult();
                                let info = pinfo.read(event.Data);
                                log("SUB_TASK_REWARD_RESULT:", info);
                                ExternalFun.getEventCenter().emit("TASK_TAKE_REWARD", info);
                        } else if (CMD_Define.SUB_SPREATERREWORD_RESULT == event.SubCmdID) {
                                let pinfo: CMD_SPreaterRewordResult = new CMD_SPreaterRewordResult();
                                let info = pinfo.read(event.Data);
                                log("SUB_SPREATERREWORD_RESULT:", info);
                                ExternalFun.getEventCenter().emit("SC_SPREATER_REWARD", info);
                                //GlobalUserItem.lUserScore = info.lScore+info.lInsureScore;
                                //GlobalUserItem.lUserInsure = info.lInsureScore;
                        } else if (CMD_Define.DBO_BIND_MOBILE_RESULT == event.SubCmdID) {
                                log("DBO_BIND_MOBILE_RESULT1:");
                                let pinfo: CMD_SC_BlindMobile = new CMD_SC_BlindMobile();
                                let info = pinfo.read(event.Data);
                                log("DBO_BIND_MOBILE_RESULT:", info);
                                ExternalFun.getEventCenter().emit("MSG_BLIND_RESULT", info);
                        }
                }

                log("----------------------------------------------- end")

        }

        backToHall() {
                log("[backToHall]")
                SceneManager.getInstance().hideWaitLayer();
                if (this._viewFrame && this._viewFrame.onExitTable) {
                        this.bChangeDesk = false
                        //this._viewFrame.onSitup();
                        this._viewFrame.onExitTable();

                        GlobalUserItem.nCurrentServerID = 0;
                        GlobalUserItem.isGameReConnet = false;
                        this.setViewFrame(null);
                        this._wPriTableID = PublicDefine.INVALID_WORD;
                }

                // 关闭socket
                BaseFrame.getInstance().CloseSocket();
        }

        backToHall1() {
                log("[backToHall]1")
                SceneManager.getInstance().hideWaitLayer();
                if (this._viewFrame && this._viewFrame.onExitTable) {
                        this.bChangeDesk = false
                        //this._viewFrame.onSitup();
                        this._viewFrame.onExitTable();

                        GlobalUserItem.nCurrentServerID = 0;
                        GlobalUserItem.isGameReConnet = false;
                        this.setViewFrame(null);
                        this._wPriTableID = PublicDefine.INVALID_WORD;
                }
        }

        //比赛模式
        onMatchEvent(sub, pData) {
                if (this._viewFrame) {
                        this._viewFrame.onEventMatch(sub, pData);
                }
        }

        // 游戏框架消息
        onSocketFrameEvent(sub, pData) {
                log("场景消息", sub, pData)
                if (CMD_Define.SUB_GF_GAME_SCENE == sub) {
                        log("比赛现场")
                        SceneManager.getInstance().hideWaitLayer();
                        if (this._viewFrame && this._viewFrame.onEventGameScene)
                                this._viewFrame.onEventGameScene(this._cbGameStatus, pData);
                        else {
                                log("game scene did not respon!")
                                if (!this._viewFrame) {
                                        log("viewframe is nill!")
                                }
                                else {
                                        log("onEventGameScene is null!")
                                }
                        }
                }
                else if (CMD_Define.SUB_GF_JOIN_STATUS == sub) {
                        log("加入游戏");
                        if (this._viewFrame && this._viewFrame.onEventStatus)
                                this._viewFrame.onEventStatus(pData);
                }
                else if (CMD_Define.SUB_GF_GAME_STATUS == sub) {
                        log("游戏状态");
                        this._cbGameStatus = pData.Pop_Byte();
                        this._cbAllowLookon = pData.Pop_Byte();
                }
                //游戏聊天
                else if (CMD_Define.SUB_GF_USER_CHAT == sub) {
                        //聊天消息

                        var pDataChats: CMD_GF_S_UserChat = new CMD_GF_S_UserChat();
                        var pDataChats = pDataChats.read(pData);

                        log("shou SUB_GF_USER_CHAT pDataChats", JSON.stringify(pDataChats));
                        //获取玩家昵称
                        var useritem = this._UserList[pDataChats.dwSendUserID]
                        //如果找不到玩家，不发送
                        if (null == useritem || undefined == useritem) {
                                return;
                        }
                        // pDataChats.szNick = useritem.szNickName
                        //如果该玩家不是和我同桌，不处理
                        if (this._wTableID == PublicDefine.INVALID_WORD || this._wTableID != useritem.wTableID) {
                                return
                        }
                        //提供聊天接口 
                        if (this._viewFrame && this._viewFrame.onUserChat) {
                                //播放聊天语音（待定）
                                //聊天接口
                                this._viewFrame.onUserChat(pDataChats, useritem.wChairID)
                        }
                }
                //游戏表情聊天
                else if (CMD_Define.SUB_GF_USER_EXPRESSION == sub) {
                        //聊天消息
                        var pDataExpression: CMD_GF_S_UserExpression = new CMD_GF_S_UserExpression();
                        var pDataExpr = pDataExpression.read(pData);

                        log("[SUB_GF_USER_EXPRESSION] pDataExpr", JSON.stringify(pDataExpr))
                        //获取玩家昵称
                        var useritem = this._UserList[pDataExpr.dwSendUserID]
                        var obsuseritem = this._UserList[pDataExpr.dwTargerUserID];
                        //如果找不到玩家，不发送
                        if (null == useritem || undefined == useritem) {
                                return;
                        }
                        //pDataExpr.szNick = useritem.szNickName
                        //如果该玩家不是和我同桌，不处理
                        if (this._wTableID == PublicDefine.INVALID_WORD || this._wTableID != useritem.wTableID) {
                                return
                        }
                        //提供表情接口
                        if (this._viewFrame && this._viewFrame.onUserExpression) {
                                //表情接口
                                this._viewFrame.onUserExpression(pDataExpr, useritem.wChairID, obsuseritem.wChairID)
                        }
                }
                else if (CMD_Define.SUB_GF_GAME_SYSTEM_MESSAGE == sub) {
                        var pSysMsg: CMD_CS_S_SystemMessage = new CMD_CS_S_SystemMessage();
                        var msgInfo = pSysMsg.read(pData);
                        log("SUB_GR_REQ_FAILURE1", msgInfo.wType)

                        if (msgInfo.wType == 1515) {
                                //双倍充值界面弹出
                                GlobalUserItem.bOpenDoubleRecharege = 1;
                        } else if (msgInfo.wType == 1517) {
                                GlobalUserItem.bWithout100 = true;
                                // ExternalFun.getTipLayer().showDoubleBut("",()=>{

                                // },2);
                                ExternalFun.getEventCenter().emit("MSG_CAN_WITHOUT_100");
                        } else if (msgInfo.wType == 1518) {
                                ExternalFun.getToastLayer().showToast(2, msgInfo.szContent);
                        } else {
                                GlobalUserItem.hallMgsType = 1;
                        }
                        GlobalUserItem.msgInfo_tmp = msgInfo;
                }
                else if (CMD_Define.SUB_GF_NOTICE_LOCKSERVERID == sub) {
                        var pLockInfo: CMD_GF_C_LockServerID = new CMD_GF_C_LockServerID();
                        var LockInfo = pLockInfo.read(pData);

                        if (0 != LockInfo.wServer) {
                                GlobalUserItem.nCurrentServerID = LockInfo.wServer;
                        }
                        else {
                                ExternalFun.getToastLayer().showToast(2, LockInfo.szContent);
                        }
                        if (0 != LockInfo.dwKindID) {
                                GlobalUserItem.nCurrentKindID = LockInfo.dwKindID;
                        }
                        ExternalFun.getTipLayer().showTip(LockInfo.szContent, function () {
                                GameFrameEngine.getInstance().onLogonRoomByServerID(GlobalUserItem.nCurrentServerID);
                        }.bind(this), 2, function () {
                                SceneManager.getInstance().hideWaitLayer();
                        }.bind(this));
                }
        }

        //更新桌椅用户
        onUpDataTableUser(tableid, chairid, useritem) {
                var id = tableid;
                var idex = chairid;
                if (null == this._tableUserList[id]) {
                        this._tableUserList[id] = [];
                }
                if (undefined != useritem) {
                        this._tableUserList[id][idex] = useritem;
                }
                else {
                        this._tableUserList[id][idex] = null;
                }
        }

        //获取桌子上玩家信息，如果不传chairID，则返回桌子上全部玩家数组
        onGetTableUserInfo(tableID: number, chairID: number = 65535) {
                if (chairID == 65535 && null != this._tableUserList[tableID]) {
                        return this._tableUserList[tableID];
                }
                else if (this._tableUserList[tableID] && this._tableUserList[tableID][chairID]) {
                        return this._tableUserList[tableID][chairID];
                }
                return null;
        }

        getInfo() {
                // var list = GameFrameEngine.getInstance()._UserList;
                // ExternalFun.logcat("curInfostart");
                // for(var i in list){
                //     var curInfo = list[i];
                //     if(curInfo)
                //     ExternalFun.logcat("curInfo",curInfo);
                // }
                // ExternalFun.logcat("curInfoend");
        }

        //删除用户
        onRemoveUser(dwUserID) {
                this._UserList[dwUserID] = null;
                log("onRemoveUserId", dwUserID);
                log("onRemoveUser", this._UserList);
                this.getInfo();
        }

        //获取自己游戏信息
        GetMeUserItem() {
                return this._UserList[GlobalUserItem.dwUserID]
        }

        //获取游戏状态
        GetGameStatus() {
                return this._cbGameStatus;
        }

        //获取游戏状态
        SetGameStatus(cbGameStatus) {
                this._cbGameStatus = cbGameStatus;
        }

        //获取桌子ID
        GetTableID() {
                return this._wTableID;
        }

        //获取椅子ID
        GetChairID() {
                return this._wChairID;
        }

        //获取游戏信息
        getGameInfo(nKindID): tagGameKindItem {
                var gameNum = GlobalUserItem.listGameInfo.length;
                for (var i = 0; i < gameNum; i++) {
                        var info = GlobalUserItem.listGameInfo[i];
                        if (nKindID == info.dwKindID) {
                                return info;
                        }
                }
                return null;
        }

        getEventCenter(): EventTarget {
                return ExternalFun.getEventCenter();
                //return director.getScene().getChildByName('EventCenter');
        }

        //获取道具信息
        getPropertyInfo(nKindID): tagPropertyItem {
                var num = GlobalUserItem.listPropInfo.length;
                for (var i = 0; i < num; i++) {
                        var info = GlobalUserItem.listPropInfo[i];
                        if (nKindID == info.dwPropertyID) {
                                return info;
                        }
                }
                return null;
        }
}
