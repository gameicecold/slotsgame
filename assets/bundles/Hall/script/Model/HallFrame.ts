// import { _decorator, ss } from 'cc';
// import { BaseFrame } from "../../../../Script/BaseFrame";
// import { ExternalFun } from "../../../../Script/External/ExternalFun";
// import { HeartManager } from "../../../../Script/External/HeartManager";
// import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
// import { CMD_Define } from "../../../../Script/Head/CMD_Define";
// import { CMD_Error_Info } from "../../../../Script/Head/CMD_GameServer";
// import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
// import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
// import SceneManager from "../../../../Script/Model/SceneManager";
// import { HallDataMgr } from "../External/HallDataMgr";
// import { CMD_CashBack, CMD_CheckInInfo, CMD_CheckInResult, CMD_ConfigServer, CMD_CS_ShareChildUserList, CMD_GetShareRewordResult, CMD_GetShareRewordType, CMD_GetUserPlazaDataSuss, CMD_GetUserRewordResult, CMD_GetUserTransferInfo, CMD_LoadEveryDayLogonReword, CMD_LoadEveryDayReword, CMD_LoginGameMsg, CMD_PlayOneRound, CMD_PlayTurnTable, CMD_PlayTurnTableResult, CMD_ShareDayCollectList, CMD_Transfer, CMD_TurnTableInfoResult, CMD_UseRoundResultResult, CMD_UserRechargeConfigResult, CMD_UserRoundGameConfigResult, CMD_UserVipConfigResult, DBO_CashOutOrderListHead, DBO_PDDPageInfo, DBO_PDDWithDrawResult, DBO_ShareDayCollectListHead, DBO_SharePddChildListHead, DBO_SharePersonCollectListHead, DBO_ShareUserPageHeadGold, DBO_ShareWithDrawResult, DBO_TransferOrderListHead, SUB_GIVE_REVRYDAY_LOGONREWORD, tagCashOutChildItem, tagDayCardItem, tagDayCardItemGold, tagDayCardItemGoldHead, tagRechargeConfig, tagRoundCofigItem, tagRoundCofigItemNew, tagShareChildItem, tagShareDayCollectItem, tagSharePddChildItem, tagSharePersonCollectItem, tagTransferChildItem, tagVipLevelConfig } from "../Head/CMD_HallFrame";
// import { CMD_Hall_Define } from "../Head/CMD_Hall_Define";
// import { PersistRootMgr } from "../public/PersistRootMgr";
// import { ErrorSeverMgr } from "./ErrorSeverMgr";

// export class HallFrame {
//   private static instance: HallFrame = null;
//   public static getInstance(): HallFrame {
//         // if (null == this.instance) {
//         // this.instance = new HallFrame();
//         // this.instance.onInitData()
//         // }
//         // return this.instance;
//   }
//   sendPing() {
//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_CS_HARET, 1);
//   }
// //  // sendKycinfo(){
// //  //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_LOGON,CMD_Hall_Define.SUB_KYC_INFO);
// //  // }
// //  // sendclientinfo(){
// //  //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_LOGON,CMD_Hall_Define.SUB_INFO);
// //  // }
//   sendUserInfo() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_USER_PLAZADATA);

//   }
//   sendVp() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_USER_VIPCONFIG);
//   }
// //  // sendGainVp(){
// //  //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_USER_VIPREWORD);
// //  // }
//   sendGainDayReward() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_DAYCARDREWORD);
//   }
//   sendGainCashBack() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_CASHBACK);
//   }
// //  // sendGainDaySign(){
// //  //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_DAYSIGNIN);
// //  // }
//   sendDaycard() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_DAYCARDINFOSUB_GET_DAYCARDINFO);
//   }
//   sendRoundConf() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_ROUNDGAME_CONFIG);
//   }
//   sendRoundConf2() {
//         // cc.log("fazfrt2");
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_TURNTABLEINFO);
//   }
//   sendGainRoundNew(TurnTableKey) {

//         // let data: CMD_PlayTurnTable = new CMD_PlayTurnTable();
//         // data.dwUserID = GlobalUserItem.dwUserID;
//         // data.TurnTableKey = TurnTableKey;
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_USER_PLAYTURNTABLE, data.toByteArray(), data.toByteArray().getLength());
//   }
//   sendGainRound(cbRoundType) {
//         // let data: CMD_PlayOneRound = new CMD_PlayOneRound();
//         // data.dwUserID = GlobalUserItem.dwUserID;
//         // data.cbRoundType = cbRoundType;
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_USER_USEROUND, data.toByteArray(), data.toByteArray().getLength());
//   }
//   sendShopConf() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_RECHARGE_CONFIG);
//   }
// //  //下线列表分页 页号 ，首次传1
//   sendShareL() {
// //    // let data:CMD_CS_ShareChildUserList = new CMD_CS_ShareChildUserList();
// //    // data.dwUserID = GlobalUserItem.dwUserID;
// //    // data.PageIndex = PageIndex;
// //    // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_SHAREPAGEINFO,data.toByteArray(),data.lDataLenth);
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_SHAREPAGEINFO);

//   }
//   sendShareDayCount(DaysCount) {
//         // let data: CMD_ShareDayCollectList = new CMD_ShareDayCollectList();
// //    // data.dwUserID = GlobalUserItem.dwUserID;
//         // data.DaysCount = DaysCount;
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_SHAREDAYCOLLECT, data.toByteArray(), data.toByteArray().getLength());

//   }
//   sendShareActiveNum() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_SHAREPERSONCOLLECT);

//   }
//   sendPDD() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_PDDPAGEINFO);
//   }
//   sendPDDlist() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_PDDPAGECHILDLIST);
//   }
//   sendShareWithdraw() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_ShareWithDraw);

//   }
//   sendPDDWithdraw() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_PDDSHAREWITHDRAW);
//   }
//   sendGainInvite(cbRewordType) {
//         // let data: CMD_GetShareRewordType = new CMD_GetShareRewordType();
// //    // data.dwUserID = GlobalUserItem.dwUserID;
//         // data.cbRewordType = cbRewordType;
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GETSHARA_REWORD, data.toByteArray(), data.toByteArray().getLength());

//   }
// //  //签到状态
//   sendSignState() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_CHECKIN_QUERY);
//   }
// //  //签到
//   sendSignR() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_CHECKIN_DONE);
//   }
// //  //转账信息
//   sendGetTransferInfo() {
// //    // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_USERTRANSFER_INFO);
//   }
//   sendTransfer(gameid, num) {
//         // let data: CMD_Transfer = new CMD_Transfer();
//         // data.dwTargetGameID = gameid;
//         // data.Score = num;
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_TRANSFER, data.toByteArray(), data.toByteArray().getLength());
//   }
// //  //OrderType 1出账 2入账
// //  // sendTransferList(PageIndex,OrderType){
// //  //   let data:CMD_TransferOrderList = new CMD_TransferOrderList();
// //  //   data.dwUserID = GlobalUserItem.dwUserID;
// //  //   data.PageIndex = PageIndex;
// //  //   data.OrderType = OrderType;
// //  //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_TRANSFER_ORDERLIST,data.toByteArray(), data.toByteArray().getLength());
// //  // }
//   sendwithoutList() {
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_CASHOUT_ORDERLIST);
//   }
//   sendGainReward(OperType, cbAutoRequst) {
//         // let data: CMD_LoadEveryDayReword = new CMD_LoadEveryDayReword();
//         // data.dwUserID = GlobalUserItem.dwUserID;
//         // data.OperType = OperType;
//         // data.cbAutoRequst = cbAutoRequst;
//         // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_LOAD_EVERYDAY_REWORD, data.toByteArray(), data.toByteArray().getLength());
//   }
// //  // sendLoginGameMsg(){
// //  //     let info:CMD_LoginGameMsg = new CMD_LoginGameMsg();
// //  //     info.m_userID = GlobalUserItem.dwUserID;
// //  //     info.szDynamicPass = GlobalUserItem.userInfoData.dynamicPass;
// //  //     info.m_kindId = GlobalUserItem.gameKindId;
// //  //     info.szMachine = MultiPlatform.getInstance().getAndroidID();
// //  //     info.m_kindVersion = GlobalUserItem.nClientVersion;
// //  //     cc.log("[sendLoginGameMsg] info", info);
// //  //     BaseFrame.getInstance().SendDataEncrypt(1, 2, info.toByteArray());
// //  // }
//   onInitData() {
//         // ExternalFun.getEventCenter().on("GameMsg", this.onMessageEventNew, this);
//   }
//   onMessageEventNew(event) {
// //    // cc.log("[HallFrame][onMessageEventNew] mainid",event.MainCmdID);
// //    // cc.log("[HallFrame][onMessageEventNew] SubCmdID",event.SubCmdID);
// //    // 连接成功

//         // if (event.MainCmdID == 0) {
//         // if (event.SubCmdID == 1) {

//         // SceneManager.getInstance().hideWaitLayer();
// //        // todo 发送登录游戏消息
// //        // this.sendLoginGameMsg();
//         // }
//         // } else if (event.MainCmdID == 2) {
//         // if (event.SubCmdID == 101) {
//         // let pinfo: CMD_ConfigServer = new CMD_ConfigServer();
//         // let info = pinfo.read(event.Data);
//         // cc.log("[onMessageEvent_new] SUB_GR_CONFIG_SERVER info", info);
// //        // this._wServerType = info.wServerType;
//         // HallDataMgr.getInstance().GameConfigServer = info;
//         // GameFrameEngine.getInstance()._wServerType = info.wServerType;
//         // }
//         // }
//         // else {
// //      // 
//         // }
//   }
//   onMessageEvent(event) {
// //    // if(CMD_Define.MDM_CS_HARET == event.MainCmdID){
// //    //     cc.log("fpong");
// //    //     HeartManager.getInstance().bHeartBack = 1;
// //    //     HeartManager.getInstance().clearNum();
// //    // }
//         // cc.log(`mainid:${event.MainCmdID},subcmdid:${event.SubCmdID}`);
//         // if (CMD_Hall_Define.MDM_LOGIC_LOGON == event.MainCmdID) {
// //      // if(CMD_Hall_Define.SUB_KYC_INFO == event.SubCmdID){
// //      //     var offset = event.Data.offset;
// //      //     var m8:MyByteArray = event.Data;
// //      //     var ubuf = ProtobufMgr.getInstance().getUint8ArrayByMyByte(m8,offset);
// //      //     var de:JZGame.KycInfo = JZGame.KycInfo.decode(ubuf);
// //      //     HallDataMgr.getInstance().KycInfo = de;
// //      //     cc.log("2efawe",de);
// //      //     ExternalFun.getEventCenter().emit("KYC_List",de);
// //      // }
// //      // else if(CMD_Hall_Define.SUB_INFO == event.SubCmdID){
// //      //     var offset = event.Data.offset;
// //      //     var m8:MyByteArray = event.Data;
// //      //     var ubuf = ProtobufMgr.getInstance().getUint8ArrayByMyByte(m8,offset);
// //      //     let ds:JZGame.ClientUser = JZGame.ClientUser.decode(ubuf);
// //      //     HallDataMgr.getInstance().ClientUserInfo = ds;
// //      //     cc.log("ewfsde",ds);
// //      //     ds.UserInsure = parseInt(ds.UserInsure.toString())/10000;
// //      //     ds.UserScore = parseInt(ds.UserScore.toString())/10000;
// //      //     cc.log("fawi2",ds.UserInsure);
// //      //     cc.log("fawi2",ds.UserScore);
// //      // }
//         // } else if (CMD_Hall_Define.MDM_GF_FRAME == event.MainCmdID) {
//         // this.onSocketFrameEvent(event.SubCmdID, event.Data);
//         // }
//         // else if (CMD_Define.MDM_GR_CONFIG == event.MainCmdID) {
//         // if (CMD_Define.SUB_GR_CONFIG_SERVER == event.SubCmdID) {
// //        //房间配置信息
//         // cc.log("SUB_GR_CONFIG_SERVER222");
// //        //this.onResetData();
//         // let pinfo: CMD_ConfigServer = new CMD_ConfigServer();
//         // let info = pinfo.read(event.Data);
//         // cc.log("SUB_GR_CONFIG_SERVER223", info);
// //        // this._wServerType = info.wServerType;
//         // HallDataMgr.getInstance().GameConfigServer = info;
//         // GameFrameEngine.getInstance()._wServerType = info.wServerType;
//         // }
//         // }
//         // else if (CMD_Hall_Define.MDM_LOGIC_SERVICE == event.MainCmdID) {
//         // if (CMD_Hall_Define.SUB_USERPLAZADATE_RESULT == event.SubCmdID) {
//         // var pDataBuf: CMD_GetUserPlazaDataSuccess = new CMD_GetUserPlazaDataSuccess();
//         // var pData = pDataBuf.read(event.Data);
//         // cc.log("awaefe:", pData);
//         // GlobalUserItem.setUserDataJson(pData.szUserDataJson);

//         // ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
//         // ExternalFun.getEventCenter().emit("MSG_USERREWARD_INFO", pData);
//         // } else if (CMD_Hall_Define.SUB_GET_USERVIPCONFIG_RESULT == event.SubCmdID) {
//         // let pDataBuf: CMD_UserVipConfigResult = new CMD_UserVipConfigResult();
//         // let pData = pDataBuf.read(event.Data);
//         // cc.log("SUB_GET_USERVIPCONFIG_RESULT:", pData);

//         // HallDataMgr.getInstance().vpconfig = pData;

//         // let dkarr = [];
//         // for (let i = 0; i < pData.VipLevelCount; i++) {
//         // let pd: tagVipLevelConfig = new tagVipLevelConfig();
//         // let pd2 = pd.read(event.Data);
//         // dkarr.push(pd2);
//         // }
//         // HallDataMgr.getInstance().vplevleConfigList = dkarr;
//         // cc.log("SUB_GET_USERVIPCONFIG_RESULT2", dkarr);
//         // ExternalFun.getEventCenter().emit("MSG_VPCONF_RESULT");
//         // }
// //      // else if(CMD_Hall_Define.SUB_GET_USER_REWORD_RESULT == event.SubCmdID){
// //      //   //领取
// //      //   let pDataBuf: CMD_GetUserVipRewordResult = new CMD_GetUserVipRewordResult();
// //      //   let pData = pDataBuf.read(event.Data);
// //      //   cc.log("SUB_GET_USER_REWORD_RESULT:",pData);
// //      //   //EventID vp领取1001 日卡1002 分享邀请1003 cashback1004 转盘1005 登录领取1006
// //      //   pData.EventID

// //      // }
// //      // else if(CMD_Hall_Define.SUB_GET_DAYDCARD_REWORD_RESULT == event.SubCmdID){
// //      //   //day领取
// //      //   let pDataBuf: CMD_GetUserRewordResult = new CMD_GetUserRewordResult();
// //      //   let pData = pDataBuf.read(event.Data);
// //      //   HallDataMgr.getInstance().DayState.dwAllDayCount = pData.dwAllDayCount;
// //      //   HallDataMgr.getInstance().DayState.dwCanGetDayCount = pData.dwCanGetDayCount;
// //      //   HallDataMgr.getInstance().DayState.dwHaveGetDayCount = pData.dwHaveGetDayCount;
// //      //   GlobalUserItem.setUserDataJson(pData.szUserDataJson);
// //      //   cc.log("SUB_GET_DAYDCARD_REWORD_RESULT:",pData);
// //      //   ExternalFun.getEventCenter().emit("MSG_VPGAIN_RESULT",pData);
// //      //   // ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");

// //      // }
//         // else if (CMD_Hall_Define.SUB_USER_DAYCARD_STATUS_REULST == event.SubCmdID) {
// //        //weekday配置conf和state
// //        // let pDataBuf: DBO_DayCardConfig = new DBO_DayCardConfig();
//         // let pDataBuf: tagDayCardItemGoldHead = new tagDayCardItemGoldHead();
//         // let pData = pDataBuf.read(event.Data);
//         // cc.log("SUB_USER_DAYCARD_STATUS_REULST:", pData);
//         // var arr = [];
//         // for (let i = 0; i < pData.Count; i++) {
//         // var pGameItem: tagDayCardItemGold = new tagDayCardItemGold();
//         // var Info = pGameItem.read(event.Data);
//         // arr.push(Info);
//         // }
// //        // HallDataMgr.getInstance().DayState = pData;
//         // HallDataMgr.getInstance().WkDayConflist = arr;
//         // ExternalFun.getEventCenter().emit("MSG_WKVP_RESULT");
//         // cc.log("SUB_USER_DAYCARD_STATUS_REULST2:", HallDataMgr.getInstance().WkDayConflist);
//         // }
//         // else if (CMD_Hall_Define.SUB_SHARE_PAGEINFO_REULST == event.SubCmdID) {
// //        //分享列表
// //        // let pDataBuf: DBO_ShareUserPageHead = new DBO_ShareUserPageHead();
//         // let pDataBuf: DBO_ShareUserPageHeadGold = new DBO_ShareUserPageHeadGold();
//         // let pData = pDataBuf.read(event.Data);

//         // HallDataMgr.getInstance().shareInfo2 = pData;
//         // ExternalFun.getEventCenter().emit("MSG_SHAREINFO_RESULT");
//         // cc.log("SUB_SHARE_PAGEINFO_REULST:", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_GET_SHAREDAYCOLLECT_RESULT == event.SubCmdID) {
//         // let rdata: DBO_ShareDayCollectListHead = new DBO_ShareDayCollectListHead();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GET_SHAREDAYCOLLECT_RESULT", pData);
//         // let ItemCount = pData.ItemCount;
//         // let srlist = [];
//         // for (let i = 0; i < ItemCount; i++) {
//         // let ronconfigitem: tagShareDayCollectItem = new tagShareDayCollectItem();
//         // let roitem = ronconfigitem.read(event.Data);
//         // srlist.push(roitem);
//         // }
//         // HallDataMgr.getInstance().shareDayItemList = srlist;
//         // cc.log("SUB_GET_SHAREDAYCOLLECT_RESULT2", srlist);
//         // ExternalFun.getEventCenter().emit("MSG_SHARE_DAYCOLLECT_RESULT", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_GET_SHAREPERSONCOLLECT_RESULT == event.SubCmdID) {
//         // let rdata: DBO_SharePersonCollectListHead = new DBO_SharePersonCollectListHead();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GET_SHAREPERSONCOLLECT_RESULT", pData);
//         // let ItemCount = pData.ItemCount;
//         // let list = [];
//         // for (let i = 0; i < ItemCount; i++) {
//         // let ronconfigitem: tagSharePersonCollectItem = new tagSharePersonCollectItem();
//         // let roitem = ronconfigitem.read(event.Data);
//         // list.push(roitem);
//         // }
//         // HallDataMgr.getInstance().sharePersonList = list;
//         // cc.log("SUB_GET_SHAREPERSONCOLLECT_RESULT2", list);
//         // ExternalFun.getEventCenter().emit("MSG_SHARE_PERSIONLIST_RESULT", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_GET_PDDRAGEINFO_RESULT == event.SubCmdID) {
//         // let rdata: DBO_PDDPageInfo = new DBO_PDDPageInfo();
//         // let pData = rdata.read(event.Data);
//         // HallDataMgr.getInstance().pddinfo = pData;
//         // cc.log("SUB_GET_PDDRAGEINFO_RESULT", pData);
//         // ExternalFun.getEventCenter().emit("MSG_SHARE_PDDINFO_RESULT", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_GET_PDDCHILDLIST == event.SubCmdID) {
//         // let rdata: DBO_SharePddChildListHead = new DBO_SharePddChildListHead();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GET_PDDCHILDLIST", pData);
//         // let ItemCount = pData.ItemCount;
//         // let list = [];
//         // for (let i = 0; i < ItemCount; i++) {
//         // let ronconfigitem: tagSharePddChildItem = new tagSharePddChildItem();
//         // let roitem = ronconfigitem.read(event.Data);
//         // list.push(roitem);
//         // }
//         // HallDataMgr.getInstance().tagSharePDDList = list;
//         // cc.log("SUB_GET_PDDCHILDLIST2", list);
//         // ExternalFun.getEventCenter().emit("MSG_SHARE_PDDLIST_RESULT", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_SHARE_WITHDRAW_RESULT == event.SubCmdID) {
//         // let rdata: DBO_ShareWithDrawResult = new DBO_ShareWithDrawResult();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_SHARE_WITHDRAW_RESULT", pData);
//         // ExternalFun.getEventCenter().emit("MSG_SHARE_WITHOUT_RESULT", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_PDDSHARE_WITHDRAW_RESULT == event.SubCmdID) {
//         // let rdata: DBO_PDDWithDrawResult = new DBO_PDDWithDrawResult();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_PDDSHARE_WITHDRAW_RESULT", pData);
//         // ExternalFun.getEventCenter().emit("MSG_PDD_WITHOUT_RESULT", pData);
//         // }
// //      // else if(CMD_Hall_Define.SUB_GET_SHARE_REWORD_RESULT == event.SubCmdID){
// //      //   //分享领取
// //      //   let pDataBuf: CMD_GetShareRewordResult = new CMD_GetShareRewordResult();
// //      //   let pData = pDataBuf.read(event.Data);
// //      //   let pDataBuf2: DBO_ShareUserPageHead = new DBO_ShareUserPageHead();
// //      //   let pData2 = pDataBuf2.read(event.Data);
// //      //   HallDataMgr.getInstance().shareInfo = pData2;
// //      //   cc.log("SUB_GET_SHARE_REWORD_RESULT",pData);
// //      //   cc.log("SUB_GET_SHARE_REWORD_RESULT2",pData2);
// //      //   ExternalFun.getEventCenter().emit("MSG_SHAR_REWARD_RESULT",pData);
// //      // }
//         // else if (CMD_Hall_Define.SUB_GET_ROUNDGAMECONFIG_RESULT == event.SubCmdID) {
// //        //////老转盘
//         // let rdata: CMD_UserRoundGameConfigResult = new CMD_UserRoundGameConfigResult();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GET_ROUNDGAMECONFIG_RESULT", pData);
//         // var NormalCount = pData.NormalCount;
//         // var DimondCount = pData.DimondCount;
//         // var allnum = NormalCount + DimondCount;

//         // let alllist: Array<tagRoundCofigItem> = [];
//         // for (let i = 0; i < allnum; i++) {
//         // let ronconfigitem: tagRoundCofigItem = new tagRoundCofigItem();
//         // let roitem = ronconfigitem.read(event.Data);
//         // alllist.push(roitem);
//         // }
//         // HallDataMgr.getInstance().setRoundList(alllist);
//         // ExternalFun.getEventCenter().emit("MSG_ROUNDLIST_RESULT", pData);
//         // cc.log("SUB_GET_ROUNDGAMECONFIG_RESULT2", alllist);
//         // cc.log("nomail", HallDataMgr.getInstance().roundNormalList);
//         // cc.log("diao", HallDataMgr.getInstance().roundDiondList);
//         // }
//         // else if (CMD_Hall_Define.SUB_GET_USEROUNDGAME_RESULT == event.SubCmdID) {
//         // let rdata: CMD_UseRoundResultResult = new CMD_UseRoundResultResult();
//         // let pData = rdata.read(event.Data);
//         // GlobalUserItem.setUserDataJson(pData.szUserDataJson);
// //        // GlobalUserItem.szUserDataJson.AtypeRoundCount = 0;
// //        // GlobalUserItem.szUserDataJson.BtypeRoundCount = 0;
//         // cc.log("SUB_GET_USEROUNDGAME_RESULT", pData);
//         // ExternalFun.getEventCenter().emit("MSG_CLICKROUND_RESULT", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_GET_TURNTABLEINFO_RESULT == event.SubCmdID) {
// //        //////新转盘
//         // let rdata: CMD_TurnTableInfoResult = new CMD_TurnTableInfoResult();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GET_TURNTABLEINFO_RESULT", pData);
//         // HallDataMgr.getInstance().RtableInfo = pData;
//         // let list: Array<tagRoundCofigItemNew> = [];
//         // for (let i = 0; i < pData.TableItemCount; i++) {
//         // let ronconfigitem: tagRoundCofigItemNew = new tagRoundCofigItemNew();
//         // let roitem = ronconfigitem.read(event.Data);
//         // list.push(roitem);
//         // }
//         // HallDataMgr.getInstance().curRondListNew = list;
//         // GlobalUserItem.szUserDataJson.cbHaveTurnTable = pData.CurTurnTableCount;
//         // cc.log("SUB_GET_TURNTABLEINFO_RESULT2", list);
//         // ExternalFun.getEventCenter().emit("MSG_ROUNDLISTNew_RESULT", pData);
//         // ExternalFun.getEventCenter().emit("MSG_CIRCLENUM_RED_RESULT");//大厅红点刷新
//         // }
//         // else if (CMD_Hall_Define.SUB_GET_PLAYTURNTABLE_RESULT == event.SubCmdID) {
//         // let rdata: CMD_PlayTurnTableResult = new CMD_PlayTurnTableResult();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GET_PLAYTURNTABLE_RESULT", pData);
//         // GlobalUserItem.lUserInsure = pData.Insure;
//         // GlobalUserItem.lUserScore = pData.Insure + pData.Score;

//         // GlobalUserItem.szUserDataJson.CanCashBack = pData.CanCashBack;
//         // GlobalUserItem.szUserDataJson.CashBack = pData.CashBack;
//         // GlobalUserItem.szUserDataJson.cbHaveTurnTable = pData.LeftTimes;
//         // ExternalFun.getEventCenter().emit("MSG_CLICKROUNDNEW_RESULT", pData);
//         // ExternalFun.getEventCenter().emit("MSG_CIRCLENUM_RED_RESULT");//大厅红点刷新
//         // }

//         // else if (CMD_Hall_Define.SUB_GET_RECHARGECONFIG_RESULT == event.SubCmdID) {
//         // let rdata: CMD_UserRechargeConfigResult = new CMD_UserRechargeConfigResult();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GET_RECHARGECONFIG_RESULT", pData);
//         // let count = pData.Count;
//         // let leist = [];
//         // for (let i = 0; i < count; i++) {
//         // let ronconfigitem: tagRechargeConfig = new tagRechargeConfig();
//         // let roitem = ronconfigitem.read(event.Data);
//         // leist.push(roitem);
//         // }
// //        // HallDataMgr.getInstance()._shopConfList = leist;
// //        // ExternalFun.getEventCenter().emit("EV_SHOP_CONF");
// //        // GlobalUserItem.szUserDataJson.PayCount = pData.PayCount;
// //        // cc.log("SUB_GET_RECHARGECONFIG_RESULT2:", GlobalUserItem.shopConfList);

//         // } else if (CMD_Hall_Define.SUB_CHECKIN_INFO == event.SubCmdID) {
// //        //签到状态结果
//         // let rdata: CMD_CheckInInfo = new CMD_CheckInInfo();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_CHECKIN_INFO", pData);
//         // HallDataMgr.getInstance().signInfo = pData;
//         // ExternalFun.getEventCenter().emit("MSG_DAILY_SIGN_STATE");
//         // } else if (CMD_Hall_Define.SUB_CHECKIN_RESULT == event.SubCmdID) {
//         // let rdata: CMD_CheckInResult = new CMD_CheckInResult();
//         // let pData = rdata.read(event.Data);
//         // if (pData.bSuccessed) {
//         // HallDataMgr.getInstance().signInfo.bTodayChecked = true;
//         // }
//         // GlobalUserItem.setUserDataJson(pData.szUserDataJson);
//         // cc.log("SUB_CHECKIN_RESULT", pData);
//         // ExternalFun.getEventCenter().emit("MSG_DAILY_SIGN_RESULT", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_GET_CASHBACK_RESULT == event.SubCmdID) {
//         // let rdata: CMD_CashBack = new CMD_CashBack();
//         // let pData = rdata.read(event.Data);
//         // GlobalUserItem.setUserDataJson(pData.szUserDataJson);
//         // cc.log("SUB_GET_CASHBACK_RESULT", pData);
//         // ExternalFun.getEventCenter().emit("MSG_CABACK_RESULT", pData);
//         // }
// //      // else if(CMD_Hall_Define.SUB_GET_TRANSFERINFORESULT == event.SubCmdID){
// //      //   let rdata:CMD_GetUserTransferInfo = new CMD_GetUserTransferInfo();
// //      //   let pData = rdata.read(event.Data);
// //      //   cc.log("SUB_GET_TRANSFERINFORESULT",pData);
// //      //   HallDataMgr.getInstance().CMD_GetUserTransferInfo = pData;
// //      //   GlobalUserItem.lUserScore = HallDataMgr.getInstance().CMD_GetUserTransferInfo.Score;
// //      //   ExternalFun.getEventCenter().emit("MSG_TrasferInfo_RESULT",pData);
// //      // }
//         // else if (CMD_Hall_Define.SUB_TRANSFERRESULT == event.SubCmdID) {
//         // let rdata: CMD_GetUserTransferInfo = new CMD_GetUserTransferInfo();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_TRANSFERRESULT", pData);
//         // HallDataMgr.getInstance().CMD_GetUserTransferInfo = pData;
//         // var num = pData.Score + pData.Insure;

//         // GlobalUserItem.lUserScore = num;
//         // GlobalUserItem.lUserInsure = pData.Insure;

//         // ExternalFun.getEventCenter().emit("MSG_TrasferSuccess_RESULT", pData);
//         // }
// //      // else if(CMD_Hall_Define.SUB_GET_TRANSFER_ORDERLIST_RESULT == event.SubCmdID){
// //      //   let rdata:DBO_TransferOrderListHead = new DBO_TransferOrderListHead();
// //      //   let pData = rdata.read(event.Data);
// //      //   cc.log("SUB_TRANSFERRESULT",pData);
// //      //   var num = pData.CurPageCount;
// //      //   HallDataMgr.getInstance().OrderListHead = pData;
// //      //   let arr:Array<tagTransferChildItem> = [];
// //      //   for(let i=0;i<num;i++){
// //      //     var fad:tagTransferChildItem = new tagTransferChildItem();
// //      //     let pd2 = fad.read(event.Data);
// //      //     arr.push(pd2);
// //      //   }
// //      //   ExternalFun.getEventCenter().emit("MSG_TrasferRecord",arr);
// //      //   cc.log("SUB_TRANSFERRESULT2",arr);
// //      // }
//         // else if (CMD_Hall_Define.SUB_GET_CASHOUT_ORDERLIST_RESULT == event.SubCmdID) {
//         // let rdata: DBO_CashOutOrderListHead = new DBO_CashOutOrderListHead();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GET_CASHOUT_ORDERLIST_RESULT", pData);
//         // let ItemCount = pData.AllItemCount;
//         // let list = [];
//         // for (let i = 0; i < ItemCount; i++) {
//         // let ronconfigitem: tagCashOutChildItem = new tagCashOutChildItem();
//         // let roitem = ronconfigitem.read(event.Data);
//         // list.push(roitem);
//         // }
//         // cc.log("SUB_GET_CASHOUT_ORDERLIST_RESULT2", list);
//         // HallDataMgr.getInstance().withdrawList = list;
//         // ExternalFun.getEventCenter().emit("MSG_WITHOUTLIST_RESULT");
//         // }
//         // else if (CMD_Hall_Define.SUB_LOAD_REVRYDAY_LOGONREWORD == event.SubCmdID) {
//         // var rdata: CMD_LoadEveryDayLogonReword = new CMD_LoadEveryDayLogonReword();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_LOAD_REVRYDAY_LOGONREWORD", pData);
//         // if (pData.CanShowWindow == 0) {
//         // if (pData.WillGetCashBack != 0) {
//         // PersistRootMgr.getInstance().addCoinGain();
//         // }
//         // }
//         // HallDataMgr.getInstance().cashGainInfo = pData;
//         // ExternalFun.getEventCenter().emit("MSG_LOAD_REWARD_RESULT", pData);
//         // }
//         // else if (CMD_Hall_Define.SUB_GIVE_REVRYDAY_LOGONREWORD == event.SubCmdID) {
//         // let rdata: SUB_GIVE_REVRYDAY_LOGONREWORD = new SUB_GIVE_REVRYDAY_LOGONREWORD();
//         // let pData = rdata.read(event.Data);
//         // cc.log("SUB_GIVE_REVRYDAY_LOGONREWORD", pData);
//         // ExternalFun.getEventCenter().emit("MSG_GET_REWARD_RESULT", pData);
//         // var al = GlobalUserItem.szUserDataJson.CanCashBack + GlobalUserItem.szUserDataJson.CashBack;
//         // GlobalUserItem.szUserDataJson.CanCashBack = pData.CanCashBack;
//         // GlobalUserItem.szUserDataJson.CashBack = pData.CashBack;
//         // ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
//         // }
//         // }
//         // else if (CMD_Define.MDM_CS_ERROR == event.MainCmdID) {
//         // if (CMD_Define.SUB_CS_C_SEND_ERROR_INFO == event.SubCmdID) {
// //        //主要处理同账号多地方登陆
//         // SceneManager.getInstance().hideWaitLayer();
//         // var pErrMsg: CMD_Error_Info = new CMD_Error_Info();
//         // var errInfo = pErrMsg.read(event.Data);
//         // cc.log("SUB_CS_C_SEND_ERROR_INFO", errInfo);
//         // ErrorSeverMgr.getInstance().onError(errInfo);
//         // }
//         // }

//   }
//   onSocketFrameEvent(sub, pDat) {
//         // if (CMD_Define.SUB_GF_GAME_SCENE == sub) {

//         // }
//   }
// }


// /**
//  * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
//  */
// // import { BaseFrame } from "../../../../Script/BaseFrame";
// // import { ExternalFun } from "../../../../Script/External/ExternalFun";
// // import { HeartManager } from "../../../../Script/External/HeartManager";
// // import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
// // import { CMD_Define } from "../../../../Script/Head/CMD_Define";
// // import { CMD_Error_Info } from "../../../../Script/Head/CMD_GameServer";
// // import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
// // import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
// // import SceneManager from "../../../../Script/Model/SceneManager";
// // import { HallDataMgr } from "../External/HallDataMgr";
// // import { CMD_CashBack, CMD_CheckInInfo, CMD_CheckInResult, CMD_ConfigServer, CMD_CS_ShareChildUserList, CMD_GetShareRewordResult, CMD_GetShareRewordType, CMD_GetUserPlazaDataSuccess, CMD_GetUserRewordResult, CMD_GetUserTransferInfo, CMD_LoadEveryDayLogonReword, CMD_LoadEveryDayReword, CMD_LoginGameMsg, CMD_PlayOneRound, CMD_PlayTurnTable, CMD_PlayTurnTableResult, CMD_ShareDayCollectList, CMD_Transfer, CMD_TurnTableInfoResult, CMD_UseRoundResultResult, CMD_UserRechargeConfigResult, CMD_UserRoundGameConfigResult, CMD_UserVipConfigResult, DBO_CashOutOrderListHead, DBO_PDDPageInfo, DBO_PDDWithDrawResult, DBO_ShareDayCollectListHead, DBO_SharePddChildListHead, DBO_SharePersonCollectListHead, DBO_ShareUserPageHeadGold, DBO_ShareWithDrawResult, DBO_TransferOrderListHead, SUB_GIVE_REVRYDAY_LOGONREWORD, tagCashOutChildItem, tagDayCardItem, tagDayCardItemGold, tagDayCardItemGoldHead, tagRechargeConfig, tagRoundCofigItem, tagRoundCofigItemNew, tagShareChildItem, tagShareDayCollectItem, tagSharePddChildItem, tagSharePersonCollectItem, tagTransferChildItem, tagVipLevelConfig } from "../Head/CMD_HallFrame";
// // import { CMD_Hall_Define } from "../Head/CMD_Hall_Define";
// // import { PersistRootMgr } from "../public/PersistRootMgr";
// // import { ErrorSeverMgr } from "./ErrorSeverMgr";
// // 
// // export class HallFrame {
// //   private static instance: HallFrame = null;
// //   public static getInstance(): HallFrame {
// //     if (null == this.instance) {
// //       this.instance = new HallFrame();
// //       this.instance.onInitData()
// //     }
// //     return this.instance;
// //   }
// // 
// //   sendPing() {
// //     BaseFrame.getInstance().SendData(CMD_Define.MDM_CS_HARET, 1);
// //   }
// // 
// //   // sendKycinfo(){
// //   //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_LOGON,CMD_Hall_Define.SUB_KYC_INFO);
// //   // }
// // 
// //   // sendclientinfo(){
// //   //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_LOGON,CMD_Hall_Define.SUB_INFO);
// //   // }
// // 
// //   sendUserInfo() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_USER_PLAZADATA);
// // 
// //   }
// //   sendVp() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_USER_VIPCONFIG);
// //   }
// //   // sendGainVp(){
// //   //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_USER_VIPREWORD);
// //   // }
// //   sendGainDayReward() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_DAYCARDREWORD);
// //   }
// // 
// //   sendGainCashBack() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_CASHBACK);
// //   }
// // 
// //   // sendGainDaySign(){
// //   //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_DAYSIGNIN);
// //   // }
// // 
// //   sendDaycard() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_DAYCARDINFOSUB_GET_DAYCARDINFO);
// //   }
// // 
// //   sendRoundConf() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_ROUNDGAME_CONFIG);
// //   }
// //   sendRoundConf2() {
// //     cc.log("fazfrt2");
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_TURNTABLEINFO);
// //   }
// //   sendGainRoundNew(TurnTableKey) {
// // 
// //     let data: CMD_PlayTurnTable = new CMD_PlayTurnTable();
// //     data.dwUserID = GlobalUserItem.dwUserID;
// //     data.TurnTableKey = TurnTableKey;
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_USER_PLAYTURNTABLE, data.toByteArray(), data.toByteArray().getLength());
// //   }
// // 
// //   sendGainRound(cbRoundType) {
// //     let data: CMD_PlayOneRound = new CMD_PlayOneRound();
// //     data.dwUserID = GlobalUserItem.dwUserID;
// //     data.cbRoundType = cbRoundType;
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_USER_USEROUND, data.toByteArray(), data.toByteArray().getLength());
// //   }
// // 
// // 
// //   sendShopConf() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_RECHARGE_CONFIG);
// //   }
// //   //下线列表分页 页号 ，首次传1
// //   sendShareL() {
// //     // let data:CMD_CS_ShareChildUserList = new CMD_CS_ShareChildUserList();
// //     // data.dwUserID = GlobalUserItem.dwUserID;
// //     // data.PageIndex = PageIndex;
// //     // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_SHAREPAGEINFO,data.toByteArray(),data.lDataLenth);
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_SHAREPAGEINFO);
// // 
// //   }
// //   sendShareDayCount(DaysCount) {
// //     let data: CMD_ShareDayCollectList = new CMD_ShareDayCollectList();
// //     // data.dwUserID = GlobalUserItem.dwUserID;
// //     data.DaysCount = DaysCount;
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_SHAREDAYCOLLECT, data.toByteArray(), data.toByteArray().getLength());
// // 
// //   }
// //   sendShareActiveNum() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_SHAREPERSONCOLLECT);
// // 
// //   }
// //   sendPDD() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_PDDPAGEINFO);
// //   }
// //   sendPDDlist() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_PDDPAGECHILDLIST);
// //   }
// // 
// //   sendShareWithdraw() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_ShareWithDraw);
// // 
// //   }
// //   sendPDDWithdraw() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_PDDSHAREWITHDRAW);
// //   }
// // 
// //   sendGainInvite(cbRewordType) {
// //     let data: CMD_GetShareRewordType = new CMD_GetShareRewordType();
// //     // data.dwUserID = GlobalUserItem.dwUserID;
// //     data.cbRewordType = cbRewordType;
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GETSHARA_REWORD, data.toByteArray(), data.toByteArray().getLength());
// // 
// //   }
// // 
// //   //签到状态
// //   sendSignState() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_CHECKIN_QUERY);
// //   }
// //   //签到
// //   sendSignR() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_CHECKIN_DONE);
// //   }
// // 
// //   //转账信息
// //   sendGetTransferInfo() {
// //     // BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_USERTRANSFER_INFO);
// //   }
// //   sendTransfer(gameid, num) {
// //     let data: CMD_Transfer = new CMD_Transfer();
// //     data.dwTargetGameID = gameid;
// //     data.Score = num;
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_TRANSFER, data.toByteArray(), data.toByteArray().getLength());
// //   }
// //   //OrderType 1出账 2入账
// //   // sendTransferList(PageIndex,OrderType){
// //   //   let data:CMD_TransferOrderList = new CMD_TransferOrderList();
// //   //   data.dwUserID = GlobalUserItem.dwUserID;
// //   //   data.PageIndex = PageIndex;
// //   //   data.OrderType = OrderType;
// //   //   BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE,CMD_Hall_Define.SUB_GET_TRANSFER_ORDERLIST,data.toByteArray(), data.toByteArray().getLength());
// //   // }
// //   sendwithoutList() {
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_GET_CASHOUT_ORDERLIST);
// //   }
// // 
// //   sendGainReward(OperType, cbAutoRequst) {
// //     let data: CMD_LoadEveryDayReword = new CMD_LoadEveryDayReword();
// //     data.dwUserID = GlobalUserItem.dwUserID;
// //     data.OperType = OperType;
// //     data.cbAutoRequst = cbAutoRequst;
// //     BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVICE, CMD_Hall_Define.SUB_LOAD_EVERYDAY_REWORD, data.toByteArray(), data.toByteArray().getLength());
// //   }
// // 
// //   // sendLoginGameMsg(){
// //   //     let info:CMD_LoginGameMsg = new CMD_LoginGameMsg();
// //   //     info.m_userID = GlobalUserItem.dwUserID;
// //   //     info.szDynamicPass = GlobalUserItem.userInfoData.dynamicPass;
// //   //     info.m_kindId = GlobalUserItem.gameKindId;
// //   //     info.szMachine = MultiPlatform.getInstance().getAndroidID();
// //   //     info.m_kindVersion = GlobalUserItem.nClientVersion;
// // 
// //   //     cc.log("[sendLoginGameMsg] info", info);
// //   //     BaseFrame.getInstance().SendDataEncrypt(1, 2, info.toByteArray());
// //   // }
// // 
// //   onInitData() {
// //     ExternalFun.getEventCenter().on("GameMsg", this.onMessageEventNew, this);
// //   }
// // 
// //   onMessageEventNew(event) {
// //     // cc.log("[HallFrame][onMessageEventNew] mainid",event.MainCmdID);
// //     // cc.log("[HallFrame][onMessageEventNew] SubCmdID",event.SubCmdID);
// //     // 连接成功
// // 
// //     if (event.MainCmdID == 0) {
// //       if (event.SubCmdID == 1) {
// // 
// //         SceneManager.getInstance().hideWaitLayer();
// //         // todo 发送登录游戏消息
// //         // this.sendLoginGameMsg();
// //       }
// //     } else if (event.MainCmdID == 2) {
// //       if (event.SubCmdID == 101) {
// //         let pinfo: CMD_ConfigServer = new CMD_ConfigServer();
// //         let info = pinfo.read(event.Data);
// //         cc.log("[onMessageEvent_new] SUB_GR_CONFIG_SERVER info", info);
// //         // this._wServerType = info.wServerType;
// //         HallDataMgr.getInstance().GameConfigServer = info;
// //         GameFrameEngine.getInstance()._wServerType = info.wServerType;
// //       }
// //     }
// //     else {
// //       // 
// //     }
// //   }
// //   onMessageEvent(event) {
// //     // if(CMD_Define.MDM_CS_HARET == event.MainCmdID){
// //     //     cc.log("fpong");
// //     //     HeartManager.getInstance().bHeartBack = 1;
// //     //     HeartManager.getInstance().clearNum();
// //     // }
// //     cc.log(`mainid:${event.MainCmdID},subcmdid:${event.SubCmdID}`);
// //     if (CMD_Hall_Define.MDM_LOGIC_LOGON == event.MainCmdID) {
// //       // if(CMD_Hall_Define.SUB_KYC_INFO == event.SubCmdID){
// //       //     var offset = event.Data.offset;
// //       //     var m8:MyByteArray = event.Data;
// //       //     var ubuf = ProtobufMgr.getInstance().getUint8ArrayByMyByte(m8,offset);
// //       //     var de:JZGame.KycInfo = JZGame.KycInfo.decode(ubuf);
// //       //     HallDataMgr.getInstance().KycInfo = de;
// //       //     cc.log("2efawe",de);
// //       //     ExternalFun.getEventCenter().emit("KYC_List",de);
// //       // }
// //       // else if(CMD_Hall_Define.SUB_INFO == event.SubCmdID){
// //       //     var offset = event.Data.offset;
// //       //     var m8:MyByteArray = event.Data;
// //       //     var ubuf = ProtobufMgr.getInstance().getUint8ArrayByMyByte(m8,offset);
// //       //     let ds:JZGame.ClientUser = JZGame.ClientUser.decode(ubuf);
// //       //     HallDataMgr.getInstance().ClientUserInfo = ds;
// //       //     cc.log("ewfsde",ds);
// //       //     ds.UserInsure = parseInt(ds.UserInsure.toString())/10000;
// //       //     ds.UserScore = parseInt(ds.UserScore.toString())/10000;
// //       //     cc.log("fawi2",ds.UserInsure);
// //       //     cc.log("fawi2",ds.UserScore);
// //       // }
// //     } else if (CMD_Hall_Define.MDM_GF_FRAME == event.MainCmdID) {
// //       this.onSocketFrameEvent(event.SubCmdID, event.Data);
// //     }
// //     else if (CMD_Define.MDM_GR_CONFIG == event.MainCmdID) {
// //       if (CMD_Define.SUB_GR_CONFIG_SERVER == event.SubCmdID) {
// //         //房间配置信息
// //         cc.log("SUB_GR_CONFIG_SERVER222");
// //         //this.onResetData();
// //         let pinfo: CMD_ConfigServer = new CMD_ConfigServer();
// //         let info = pinfo.read(event.Data);
// //         cc.log("SUB_GR_CONFIG_SERVER223", info);
// //         // this._wServerType = info.wServerType;
// //         HallDataMgr.getInstance().GameConfigServer = info;
// //         GameFrameEngine.getInstance()._wServerType = info.wServerType;
// //       }
// //     }
// //     else if (CMD_Hall_Define.MDM_LOGIC_SERVICE == event.MainCmdID) {
// //       if (CMD_Hall_Define.SUB_USERPLAZADATE_RESULT == event.SubCmdID) {
// //         var pDataBuf: CMD_GetUserPlazaDataSuccess = new CMD_GetUserPlazaDataSuccess();
// //         var pData = pDataBuf.read(event.Data);
// //         cc.log("awaefe:", pData);
// //         GlobalUserItem.setUserDataJson(pData.szUserDataJson);
// // 
// //         ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
// //         ExternalFun.getEventCenter().emit("MSG_USERREWARD_INFO", pData);
// //       } else if (CMD_Hall_Define.SUB_GET_USERVIPCONFIG_RESULT == event.SubCmdID) {
// //         let pDataBuf: CMD_UserVipConfigResult = new CMD_UserVipConfigResult();
// //         let pData = pDataBuf.read(event.Data);
// //         cc.log("SUB_GET_USERVIPCONFIG_RESULT:", pData);
// // 
// //         HallDataMgr.getInstance().vpconfig = pData;
// // 
// //         let dkarr = [];
// //         for (let i = 0; i < pData.VipLevelCount; i++) {
// //           let pd: tagVipLevelConfig = new tagVipLevelConfig();
// //           let pd2 = pd.read(event.Data);
// //           dkarr.push(pd2);
// //         }
// //         HallDataMgr.getInstance().vplevleConfigList = dkarr;
// //         cc.log("SUB_GET_USERVIPCONFIG_RESULT2", dkarr);
// //         ExternalFun.getEventCenter().emit("MSG_VPCONF_RESULT");
// //       }
// //       // else if(CMD_Hall_Define.SUB_GET_USER_REWORD_RESULT == event.SubCmdID){
// //       //   //领取
// //       //   let pDataBuf: CMD_GetUserVipRewordResult = new CMD_GetUserVipRewordResult();
// //       //   let pData = pDataBuf.read(event.Data);
// //       //   cc.log("SUB_GET_USER_REWORD_RESULT:",pData);
// //       //   //EventID vp领取1001 日卡1002 分享邀请1003 cashback1004 转盘1005 登录领取1006
// //       //   pData.EventID
// // 
// //       // }
// //       // else if(CMD_Hall_Define.SUB_GET_DAYDCARD_REWORD_RESULT == event.SubCmdID){
// //       //   //day领取
// //       //   let pDataBuf: CMD_GetUserRewordResult = new CMD_GetUserRewordResult();
// //       //   let pData = pDataBuf.read(event.Data);
// //       //   HallDataMgr.getInstance().DayState.dwAllDayCount = pData.dwAllDayCount;
// //       //   HallDataMgr.getInstance().DayState.dwCanGetDayCount = pData.dwCanGetDayCount;
// //       //   HallDataMgr.getInstance().DayState.dwHaveGetDayCount = pData.dwHaveGetDayCount;
// //       //   GlobalUserItem.setUserDataJson(pData.szUserDataJson);
// //       //   cc.log("SUB_GET_DAYDCARD_REWORD_RESULT:",pData);
// //       //   ExternalFun.getEventCenter().emit("MSG_VPGAIN_RESULT",pData);
// //       //   // ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
// // 
// //       // }
// //       else if (CMD_Hall_Define.SUB_USER_DAYCARD_STATUS_REULST == event.SubCmdID) {
// //         //weekday配置conf和state
// //         // let pDataBuf: DBO_DayCardConfig = new DBO_DayCardConfig();
// //         let pDataBuf: tagDayCardItemGoldHead = new tagDayCardItemGoldHead();
// //         let pData = pDataBuf.read(event.Data);
// //         cc.log("SUB_USER_DAYCARD_STATUS_REULST:", pData);
// //         var arr = [];
// //         for (let i = 0; i < pData.Count; i++) {
// //           var pGameItem: tagDayCardItemGold = new tagDayCardItemGold();
// //           var Info = pGameItem.read(event.Data);
// //           arr.push(Info);
// //         }
// //         // HallDataMgr.getInstance().DayState = pData;
// //         HallDataMgr.getInstance().WkDayConflist = arr;
// //         ExternalFun.getEventCenter().emit("MSG_WKVP_RESULT");
// //         cc.log("SUB_USER_DAYCARD_STATUS_REULST2:", HallDataMgr.getInstance().WkDayConflist);
// //       }
// //       else if (CMD_Hall_Define.SUB_SHARE_PAGEINFO_REULST == event.SubCmdID) {
// //         //分享列表
// //         // let pDataBuf: DBO_ShareUserPageHead = new DBO_ShareUserPageHead();
// //         let pDataBuf: DBO_ShareUserPageHeadGold = new DBO_ShareUserPageHeadGold();
// //         let pData = pDataBuf.read(event.Data);
// // 
// //         HallDataMgr.getInstance().shareInfo2 = pData;
// //         ExternalFun.getEventCenter().emit("MSG_SHAREINFO_RESULT");
// //         cc.log("SUB_SHARE_PAGEINFO_REULST:", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_GET_SHAREDAYCOLLECT_RESULT == event.SubCmdID) {
// //         let rdata: DBO_ShareDayCollectListHead = new DBO_ShareDayCollectListHead();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GET_SHAREDAYCOLLECT_RESULT", pData);
// //         let ItemCount = pData.ItemCount;
// //         let srlist = [];
// //         for (let i = 0; i < ItemCount; i++) {
// //           let ronconfigitem: tagShareDayCollectItem = new tagShareDayCollectItem();
// //           let roitem = ronconfigitem.read(event.Data);
// //           srlist.push(roitem);
// //         }
// //         HallDataMgr.getInstance().shareDayItemList = srlist;
// //         cc.log("SUB_GET_SHAREDAYCOLLECT_RESULT2", srlist);
// //         ExternalFun.getEventCenter().emit("MSG_SHARE_DAYCOLLECT_RESULT", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_GET_SHAREPERSONCOLLECT_RESULT == event.SubCmdID) {
// //         let rdata: DBO_SharePersonCollectListHead = new DBO_SharePersonCollectListHead();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GET_SHAREPERSONCOLLECT_RESULT", pData);
// //         let ItemCount = pData.ItemCount;
// //         let list = [];
// //         for (let i = 0; i < ItemCount; i++) {
// //           let ronconfigitem: tagSharePersonCollectItem = new tagSharePersonCollectItem();
// //           let roitem = ronconfigitem.read(event.Data);
// //           list.push(roitem);
// //         }
// //         HallDataMgr.getInstance().sharePersonList = list;
// //         cc.log("SUB_GET_SHAREPERSONCOLLECT_RESULT2", list);
// //         ExternalFun.getEventCenter().emit("MSG_SHARE_PERSIONLIST_RESULT", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_GET_PDDRAGEINFO_RESULT == event.SubCmdID) {
// //         let rdata: DBO_PDDPageInfo = new DBO_PDDPageInfo();
// //         let pData = rdata.read(event.Data);
// //         HallDataMgr.getInstance().pddinfo = pData;
// //         cc.log("SUB_GET_PDDRAGEINFO_RESULT", pData);
// //         ExternalFun.getEventCenter().emit("MSG_SHARE_PDDINFO_RESULT", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_GET_PDDCHILDLIST == event.SubCmdID) {
// //         let rdata: DBO_SharePddChildListHead = new DBO_SharePddChildListHead();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GET_PDDCHILDLIST", pData);
// //         let ItemCount = pData.ItemCount;
// //         let list = [];
// //         for (let i = 0; i < ItemCount; i++) {
// //           let ronconfigitem: tagSharePddChildItem = new tagSharePddChildItem();
// //           let roitem = ronconfigitem.read(event.Data);
// //           list.push(roitem);
// //         }
// //         HallDataMgr.getInstance().tagSharePDDList = list;
// //         cc.log("SUB_GET_PDDCHILDLIST2", list);
// //         ExternalFun.getEventCenter().emit("MSG_SHARE_PDDLIST_RESULT", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_SHARE_WITHDRAW_RESULT == event.SubCmdID) {
// //         let rdata: DBO_ShareWithDrawResult = new DBO_ShareWithDrawResult();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_SHARE_WITHDRAW_RESULT", pData);
// //         ExternalFun.getEventCenter().emit("MSG_SHARE_WITHOUT_RESULT", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_PDDSHARE_WITHDRAW_RESULT == event.SubCmdID) {
// //         let rdata: DBO_PDDWithDrawResult = new DBO_PDDWithDrawResult();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_PDDSHARE_WITHDRAW_RESULT", pData);
// //         ExternalFun.getEventCenter().emit("MSG_PDD_WITHOUT_RESULT", pData);
// //       }
// //       // else if(CMD_Hall_Define.SUB_GET_SHARE_REWORD_RESULT == event.SubCmdID){
// //       //   //分享领取
// //       //   let pDataBuf: CMD_GetShareRewordResult = new CMD_GetShareRewordResult();
// //       //   let pData = pDataBuf.read(event.Data);
// //       //   let pDataBuf2: DBO_ShareUserPageHead = new DBO_ShareUserPageHead();
// //       //   let pData2 = pDataBuf2.read(event.Data);
// //       //   HallDataMgr.getInstance().shareInfo = pData2;
// //       //   cc.log("SUB_GET_SHARE_REWORD_RESULT",pData);
// //       //   cc.log("SUB_GET_SHARE_REWORD_RESULT2",pData2);
// //       //   ExternalFun.getEventCenter().emit("MSG_SHAR_REWARD_RESULT",pData);
// //       // }
// //       else if (CMD_Hall_Define.SUB_GET_ROUNDGAMECONFIG_RESULT == event.SubCmdID) {
// //         //////老转盘
// //         let rdata: CMD_UserRoundGameConfigResult = new CMD_UserRoundGameConfigResult();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GET_ROUNDGAMECONFIG_RESULT", pData);
// //         var NormalCount = pData.NormalCount;
// //         var DimondCount = pData.DimondCount;
// //         var allnum = NormalCount + DimondCount;
// // 
// //         let alllist: Array<tagRoundCofigItem> = [];
// //         for (let i = 0; i < allnum; i++) {
// //           let ronconfigitem: tagRoundCofigItem = new tagRoundCofigItem();
// //           let roitem = ronconfigitem.read(event.Data);
// //           alllist.push(roitem);
// //         }
// //         HallDataMgr.getInstance().setRoundList(alllist);
// //         ExternalFun.getEventCenter().emit("MSG_ROUNDLIST_RESULT", pData);
// //         cc.log("SUB_GET_ROUNDGAMECONFIG_RESULT2", alllist);
// //         cc.log("nomail", HallDataMgr.getInstance().roundNormalList);
// //         cc.log("diao", HallDataMgr.getInstance().roundDiondList);
// //       }
// //       else if (CMD_Hall_Define.SUB_GET_USEROUNDGAME_RESULT == event.SubCmdID) {
// //         let rdata: CMD_UseRoundResultResult = new CMD_UseRoundResultResult();
// //         let pData = rdata.read(event.Data);
// //         GlobalUserItem.setUserDataJson(pData.szUserDataJson);
// //         // GlobalUserItem.szUserDataJson.AtypeRoundCount = 0;
// //         // GlobalUserItem.szUserDataJson.BtypeRoundCount = 0;
// //         cc.log("SUB_GET_USEROUNDGAME_RESULT", pData);
// //         ExternalFun.getEventCenter().emit("MSG_CLICKROUND_RESULT", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_GET_TURNTABLEINFO_RESULT == event.SubCmdID) {
// //         //////新转盘
// //         let rdata: CMD_TurnTableInfoResult = new CMD_TurnTableInfoResult();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GET_TURNTABLEINFO_RESULT", pData);
// //         HallDataMgr.getInstance().RtableInfo = pData;
// //         let list: Array<tagRoundCofigItemNew> = [];
// //         for (let i = 0; i < pData.TableItemCount; i++) {
// //           let ronconfigitem: tagRoundCofigItemNew = new tagRoundCofigItemNew();
// //           let roitem = ronconfigitem.read(event.Data);
// //           list.push(roitem);
// //         }
// //         HallDataMgr.getInstance().curRondListNew = list;
// //         GlobalUserItem.szUserDataJson.cbHaveTurnTable = pData.CurTurnTableCount;
// //         cc.log("SUB_GET_TURNTABLEINFO_RESULT2", list);
// //         ExternalFun.getEventCenter().emit("MSG_ROUNDLISTNew_RESULT", pData);
// //         ExternalFun.getEventCenter().emit("MSG_CIRCLENUM_RED_RESULT");//大厅红点刷新
// //       }
// //       else if (CMD_Hall_Define.SUB_GET_PLAYTURNTABLE_RESULT == event.SubCmdID) {
// //         let rdata: CMD_PlayTurnTableResult = new CMD_PlayTurnTableResult();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GET_PLAYTURNTABLE_RESULT", pData);
// //         GlobalUserItem.lUserInsure = pData.Insure;
// //         GlobalUserItem.lUserScore = pData.Insure + pData.Score;
// // 
// //         GlobalUserItem.szUserDataJson.CanCashBack = pData.CanCashBack;
// //         GlobalUserItem.szUserDataJson.CashBack = pData.CashBack;
// //         GlobalUserItem.szUserDataJson.cbHaveTurnTable = pData.LeftTimes;
// //         ExternalFun.getEventCenter().emit("MSG_CLICKROUNDNEW_RESULT", pData);
// //         ExternalFun.getEventCenter().emit("MSG_CIRCLENUM_RED_RESULT");//大厅红点刷新
// //       }
// // 
// //       else if (CMD_Hall_Define.SUB_GET_RECHARGECONFIG_RESULT == event.SubCmdID) {
// //         let rdata: CMD_UserRechargeConfigResult = new CMD_UserRechargeConfigResult();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GET_RECHARGECONFIG_RESULT", pData);
// //         let count = pData.Count;
// //         let leist = [];
// //         for (let i = 0; i < count; i++) {
// //           let ronconfigitem: tagRechargeConfig = new tagRechargeConfig();
// //           let roitem = ronconfigitem.read(event.Data);
// //           leist.push(roitem);
// //         }
// //         // HallDataMgr.getInstance()._shopConfList = leist;
// //         // ExternalFun.getEventCenter().emit("EV_SHOP_CONF");
// //         // GlobalUserItem.szUserDataJson.PayCount = pData.PayCount;
// //         // cc.log("SUB_GET_RECHARGECONFIG_RESULT2:", GlobalUserItem.shopConfList);
// // 
// //       } else if (CMD_Hall_Define.SUB_CHECKIN_INFO == event.SubCmdID) {
// //         //签到状态结果
// //         let rdata: CMD_CheckInInfo = new CMD_CheckInInfo();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_CHECKIN_INFO", pData);
// //         HallDataMgr.getInstance().signInfo = pData;
// //         ExternalFun.getEventCenter().emit("MSG_DAILY_SIGN_STATE");
// //       } else if (CMD_Hall_Define.SUB_CHECKIN_RESULT == event.SubCmdID) {
// //         let rdata: CMD_CheckInResult = new CMD_CheckInResult();
// //         let pData = rdata.read(event.Data);
// //         if (pData.bSuccessed) {
// //           HallDataMgr.getInstance().signInfo.bTodayChecked = true;
// //         }
// //         GlobalUserItem.setUserDataJson(pData.szUserDataJson);
// //         cc.log("SUB_CHECKIN_RESULT", pData);
// //         ExternalFun.getEventCenter().emit("MSG_DAILY_SIGN_RESULT", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_GET_CASHBACK_RESULT == event.SubCmdID) {
// //         let rdata: CMD_CashBack = new CMD_CashBack();
// //         let pData = rdata.read(event.Data);
// //         GlobalUserItem.setUserDataJson(pData.szUserDataJson);
// //         cc.log("SUB_GET_CASHBACK_RESULT", pData);
// //         ExternalFun.getEventCenter().emit("MSG_CABACK_RESULT", pData);
// //       }
// //       // else if(CMD_Hall_Define.SUB_GET_TRANSFERINFORESULT == event.SubCmdID){
// //       //   let rdata:CMD_GetUserTransferInfo = new CMD_GetUserTransferInfo();
// //       //   let pData = rdata.read(event.Data);
// //       //   cc.log("SUB_GET_TRANSFERINFORESULT",pData);
// //       //   HallDataMgr.getInstance().CMD_GetUserTransferInfo = pData;
// //       //   GlobalUserItem.lUserScore = HallDataMgr.getInstance().CMD_GetUserTransferInfo.Score;
// //       //   ExternalFun.getEventCenter().emit("MSG_TrasferInfo_RESULT",pData);
// //       // }
// //       else if (CMD_Hall_Define.SUB_TRANSFERRESULT == event.SubCmdID) {
// //         let rdata: CMD_GetUserTransferInfo = new CMD_GetUserTransferInfo();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_TRANSFERRESULT", pData);
// //         HallDataMgr.getInstance().CMD_GetUserTransferInfo = pData;
// //         var num = pData.Score + pData.Insure;
// // 
// //         GlobalUserItem.lUserScore = num;
// //         GlobalUserItem.lUserInsure = pData.Insure;
// // 
// //         ExternalFun.getEventCenter().emit("MSG_TrasferSuccess_RESULT", pData);
// //       }
// //       // else if(CMD_Hall_Define.SUB_GET_TRANSFER_ORDERLIST_RESULT == event.SubCmdID){
// //       //   let rdata:DBO_TransferOrderListHead = new DBO_TransferOrderListHead();
// //       //   let pData = rdata.read(event.Data);
// //       //   cc.log("SUB_TRANSFERRESULT",pData);
// //       //   var num = pData.CurPageCount;
// //       //   HallDataMgr.getInstance().OrderListHead = pData;
// //       //   let arr:Array<tagTransferChildItem> = [];
// //       //   for(let i=0;i<num;i++){
// //       //     var fad:tagTransferChildItem = new tagTransferChildItem();
// //       //     let pd2 = fad.read(event.Data);
// //       //     arr.push(pd2);
// //       //   }
// //       //   ExternalFun.getEventCenter().emit("MSG_TrasferRecord",arr);
// //       //   cc.log("SUB_TRANSFERRESULT2",arr);
// //       // }
// //       else if (CMD_Hall_Define.SUB_GET_CASHOUT_ORDERLIST_RESULT == event.SubCmdID) {
// //         let rdata: DBO_CashOutOrderListHead = new DBO_CashOutOrderListHead();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GET_CASHOUT_ORDERLIST_RESULT", pData);
// //         let ItemCount = pData.AllItemCount;
// //         let list = [];
// //         for (let i = 0; i < ItemCount; i++) {
// //           let ronconfigitem: tagCashOutChildItem = new tagCashOutChildItem();
// //           let roitem = ronconfigitem.read(event.Data);
// //           list.push(roitem);
// //         }
// //         cc.log("SUB_GET_CASHOUT_ORDERLIST_RESULT2", list);
// //         HallDataMgr.getInstance().withdrawList = list;
// //         ExternalFun.getEventCenter().emit("MSG_WITHOUTLIST_RESULT");
// //       }
// //       else if (CMD_Hall_Define.SUB_LOAD_REVRYDAY_LOGONREWORD == event.SubCmdID) {
// //         var rdata: CMD_LoadEveryDayLogonReword = new CMD_LoadEveryDayLogonReword();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_LOAD_REVRYDAY_LOGONREWORD", pData);
// //         if (pData.CanShowWindow == 0) {
// //           if (pData.WillGetCashBack != 0) {
// //             PersistRootMgr.getInstance().addCoinGain();
// //           }
// //         }
// //         HallDataMgr.getInstance().cashGainInfo = pData;
// //         ExternalFun.getEventCenter().emit("MSG_LOAD_REWARD_RESULT", pData);
// //       }
// //       else if (CMD_Hall_Define.SUB_GIVE_REVRYDAY_LOGONREWORD == event.SubCmdID) {
// //         let rdata: SUB_GIVE_REVRYDAY_LOGONREWORD = new SUB_GIVE_REVRYDAY_LOGONREWORD();
// //         let pData = rdata.read(event.Data);
// //         cc.log("SUB_GIVE_REVRYDAY_LOGONREWORD", pData);
// //         ExternalFun.getEventCenter().emit("MSG_GET_REWARD_RESULT", pData);
// //         var al = GlobalUserItem.szUserDataJson.CanCashBack + GlobalUserItem.szUserDataJson.CashBack;
// //         GlobalUserItem.szUserDataJson.CanCashBack = pData.CanCashBack;
// //         GlobalUserItem.szUserDataJson.CashBack = pData.CashBack;
// //         ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
// //       }
// //     }
// //     else if (CMD_Define.MDM_CS_ERROR == event.MainCmdID) {
// //       if (CMD_Define.SUB_CS_C_SEND_ERROR_INFO == event.SubCmdID) {
// //         //主要处理同账号多地方登陆
// //         SceneManager.getInstance().hideWaitLayer();
// //         var pErrMsg: CMD_Error_Info = new CMD_Error_Info();
// //         var errInfo = pErrMsg.read(event.Data);
// //         cc.log("SUB_CS_C_SEND_ERROR_INFO", errInfo);
// //         ErrorSeverMgr.getInstance().onError(errInfo);
// //       }
// //     }
// // 
// //   }
// // 
// //   onSocketFrameEvent(sub, pDat) {
// //     if (CMD_Define.SUB_GF_GAME_SCENE == sub) {
// // 
// //     }
// //   }
// // }
