
import { _decorator, Component, log } from 'cc';

// import { BaseDefine } from '..\Define\BaseDefine';
// import { ScenceManager } from 'HNScenceManager';
// import { GameManagerBase } from 'GameManagerBase';
// import { GamePlayer } from './GamePlayer';
// import { ProtocolGameServer } from '..\ProtocolGameServer';
// import { CGPIndividualMission } from 'CGPIndividualMission';
// import { CGPFSActivity } from 'CGPFSActivity';
// import { topTipMsg } from '..\..\homesence\topTipMsg';
// import { lackMoney } from '..\..\homesence\lackMoney';
// import { propConfig } from '..\..\homesence\propBag\propConfig';
// import { Global } from '..\Helper\Global';
// import { UIHelper } from 'UIHelper';
// import { LanguageKey } from 'LanguageKey';


const { ccclass, property } = _decorator;

// import { CServerItem } from 'CServerItem'
// import Define from 'Define'
// import GameConstant from 'GameConstant'


let enMatchTableStatus =
{
    MatchStatus_Unknow: 0,			//
    MatchStatus_Start: 1,			//开始匹配
    MatchStatus_Success: 2,			//成功
};
let SubGameCashOutPosition = [
    {KindId: 3017, x:-470, y:275},//雷神
    {KindId: 3010, x:-400, y:295},//罗马
    {KindId: 3018, x:-140, y:333},//宝藏
    {KindId: 3014,x:-470, y:272},//9线
    {KindId: 3019, x:375, y:336},//闪电
    {KindId: 3020, x:-371, y:280},//万圣节
    {KindId: 5001, x:-110, y:338},//玛雅
    {KindId: 5002, x:-110, y:338},//玛雅
    {KindId: 3021, x:-180, y:338},//蜂巢
    {KindId: 6001, x:-140, y:328},//新雷神
];

@ccclass('GameBase')
export class GameBase extends Component {
    @property
    public m_Players = [];
    @property
    public m_SelfPlayer = null;
    private _infoPrivateRoom = null;
    private _gamePersonCnt = 0;
    private _roomNum = 0;
    private _ruleIdex = 0;
    private _cellScore = 0;
    private _GPSInfo = [];
    private _GpsInfoNode = null;
    private _leaveChairID = [];
    private _gameServerItem = null;
    private _changeTableLimit = 3;
    private _gpsRecord = [];

    @property
    public marqueueArr = [];
    @property
    public delayMarqueueTime = 0;


    private _bChangeRoomNotClose = false;
    private _recommandServerItem = null;


    setChangeRoomState (_val: any) {
        // this._bChangeRoomNotClose = _val; 
    }

    getChangeRoomState () {
        // return this._bChangeRoomNotClose; 
    }

    clearInfo () {
        // Global.print("GameBase clearInfo "); 
        // this.gameName = ""; 
        // this._gpsRecord = []; 
        // this._bChangeRoomNotClose = false; 
        // while (this.m_Players && this.m_Players.length > 0) { 
            // var player = this.m_Players[0]; 
            // this.removeGamePlayerToList(player); 
            // this.deletePlayer(player); 
        // } 
    }

    exitGame () {
        // if (CServerItem.get()) { 
            // if (this.isPYQType()) { 
                // CServerItem.get().sendPyqLeave(this.getRoomId()); 
            // } 
            // CServerItem.get().SetClientKernelSink(null); 
            // Global.print("exitGame Status:" + CServerItem.get().GetServiceStatus()); 
            // GameManagerBase.Instance().disconnectServer(); 
        // } 
        // cc.vv.globalUserInfo.reqAccountInfo(); 
    }

    goldGameLeave () {
        // if(window.exitGameTimer > 0){ 
            // Global.print("clearTimeout:"+window.exitGameTimer) 
            // clearTimeout(window.exitGameTimer); 
            // window.exitGameTimer = -1; 
        // } 
        // var self = this; 
        // var backFun = function() 
        // { 
            // self.goHall(); 
            // self.exitGame(); 
        // } 
        // if (CServerItem.get()) { 
            // CServerItem.get().PerformStandUpAction(1); 
            // window.exitGameTimer = window.setTimeout(function () { 
                // window.exitGameTimer = -1; 
                // backFun(); 
            // }, 1500); 
        // }else{ 
            // backFun(); 
        // } 
    }

    goHall () {

        log("[goHall] todo")
        // this.getOnlineData () {
        // }
    
        // if (window.exitGameTimer > 0: any) {
        //         // Global.print("clearTimeout:"+window.exitGameTimer) 
        //         // clearTimeout(window.exitGameTimer); 
        //         // window.exitGameTimer = -1; 
        // }
    
        // CServerItem.get ().SetClientKernelSink(null: any) {
        // }
    
        // ScenceManager.Instance ().gameBackScence(: any) {
        // }
    
        // GameManagerBase.Instance ().setInGameServerID(-1: any) {
        // }
    }

    

    setupGameClient () {
        // Global.print("GameBase setupGameClient 启动游戏  "); 
    }

    resetGameClient () {
        // Global.print("GameBase resetGameClient 重置游戏  "); 
    }

    closeGameClient () {
        // Global.print("GameBase closeGameClient 关闭游戏  "); 
        // this.backHome(); 
        // this.exitGame(); 
    }

    onGFTableMessage (strMessage: any) {
        // Global.print("GameBase onGFTableMessage 系统滚动消息  "); 
    }

    onGFMatchInfo (matchInfo: any) {
        // Global.print("GameBase onGFMatchInfo 比赛信息  "); 
    }

    onGFMatchWaitTips (matchWaitTip: any) {
        // Global.print("GameBase onGFMatchWaitTips 比赛等待提示  "); 
    }

    onGFMatchResult (matchResult: any) {
        // Global.print("GameBase onGFMatchResult 比赛结果  "); 
    }

    getOnlineData () {
        // let URL = BaseDefine.ONLINE_DATA; 
        // let xhr = new XMLHttpRequest(); 
        // let data = "Channel=" + (this.packageName == 0 ? 1 : this.packageName); 
        // xhr.timeout = 8000; 
        // xhr.ontimeout = () => { 
            // this.getOnlineData(); 
        // } 
        // xhr.open("POST", URL); 
        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"); 
        // xhr.onreadystatechange = () => { 
            // if (xhr.readyState !== 4) { return; } 
            // if (xhr.status === 200) { 
                // cc.vv.onlineData = JSON.parse(xhr.responseText).data.ret; 
                // Global.print(cc.vv.onlineData) 
            // } 
        // }; 
        // xhr.send(data); 
    }

    onEventLookonMode (data: any) {
        // Global.print("GameBase onEventLookonMode 旁观消息  "); 
    }

    onEventSceneMessage (gameStatus: any, lookonUser: any, data: any) {
        // Global.print("GameBase onEventSceneMessage 场景消息  gameStatus = " + gameStatus); 
        // if (this.isSearcheTableGame()) { 
            // Global.print("GameBase onEventSceneMessage 场景消息  isSearcheTableGame = "); 
            // if (gameStatus != BaseDefine.GAME_STATUS_FREE) { 
                // this.OnSocketSubMatchListBack({ "cbState": 2 }); 
            // } 
        // } 
    }

    onEventGameMessage (data: any) {
        // Global.print("GameBase onEventGameMessage 游戏消息  "); 
    }

    OnGameDataBase (sub: any, data: any) {
        // Global.print("GameBase onEventGameMessage 活动消息  "); 
    }

    onSocketUpdateUniqueCode (data: any) {
        // Global.print(`收到唯一对局码: (${data.strUniqueCode})`); 
    }

    OnEventUserDataBase (data: any) {
        // Global.print("GameBase onEventGameMessage 用户信息  "); 
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // switch (msgHead.s) { 
            // case ProtocolGameServer.SUB_GR_USE_PROP_RESP: { 
                // var msg = ProtocolGameServer.CMD_GR_C_UseProp_Resp.analyzeData(dataView); 
                // var datastr = JSON.stringify(msg); 
                // Global.print("GameBase  OnEventUserDataBase  SUB_GR_USE_PROP_RESP  msg = " + datastr); 
                // var selfPlayer = this.getSelfLocalPlayer(); 
                // if (!selfPlayer) return; 
                // if (GameManagerBase.Instance().IsGoldGame()) {  //是金豆场 
                    // if (msg.dwCurrency == 1) { //金豆购买，扣钱 
                        // let score = selfPlayer.getUserScore() - msg.dwPrice; 
                        // selfPlayer.setUserScore(parseFloat(score)); 
                        // selfPlayer.upPlayerInfo(); 
                    // } 
                // } 
                // cc.vv.globalUserInfo.setUserPropNumByPropID(msg.dwPropID, msg.dwPropNum);  //设置道具数量                     
            // } 
                // break; 
            // case ProtocolGameServer.SUB_GR_PROPERTY_FAILURE: { 
                // var msg = ProtocolGameServer.CMD_GR_PropertyFailure.analyzeData(dataView); 
                // topTipMsg.showTopTipMsg(Global.gbk2Utf8(msg.szDescribeString)); 
            // } 
                // break; 
            // case ProtocolGameServer.SUB_GR_EXPRESSION_NOTIFY: { 
                // var msg = ProtocolGameServer.CMD_GR_Notify_Expression.analyzeData(dataView); 
                // Global.print("GameBase  OnEventUserDataBase  SUB_GR_EXPRESSION_NOTIFY  msg = " + JSON.stringify(msg)); 
                // var selfPlayer = this.getSelfLocalPlayer(); 
                // if (!selfPlayer) return; 
                // let callFun = this._usePropCallFun; 
                // if (callFun) { 
                    // callFun(); 
                // } if (this._usePropCallFuns) { 
                    // this._usePropCallFuns(msg); 
                // } else if (this._GameHeadInfo) { 
                    // this._GameHeadInfo.getComponent("GameHeadInfo").playMemeAni(msg); 
                // } else { 
                    // cc.resources.load("GamePrefabs/Public/GameHeadInfo", cc.Prefab, (err, prefab) => { 
                        // this._GameHeadInfo = cc.instantiate(prefab); 
                        // this._GameHeadInfo.parent = this.node; 
                        // var GameHeadInfoJS = this._GameHeadInfo.getComponent("GameHeadInfo"); 
                        // if (!GameHeadInfoJS) { 
                            // this._GameHeadInfo.addComponent("GameHeadInfo"); 
                        // } 
                        // this._GameHeadInfo.getComponent("GameHeadInfo").playMemeAni(msg); 
                    // }); 
                // } 
            // } 
                // break; 
        // } 
    }

    OnSocketSubProtectBack (bLookonUser: any, data: any) {
        // return true; 
    }

    OnSocketSubShareAddGoldBack (data: any) {
        // return true; 
    }

    onSocketSubExchangeRoom (data: any) {
        // return true; 
    }

    updateGameEndBtnPos () {
    }

    OnSocketSubMatchListBack (data: any) {
        // Global.print("GameBase OnSocketSubMatchListBack 请求匹配返回  "); 
        // if (!this.isSearcheTableGame()) { 
            // return; 
        // } 
        // if (data.cbState == enMatchTableStatus.MatchStatus_Success) { 
            // var meItem = CServerItem.get().GetMeUserItem(); 
            // if (!meItem) { 
                // return; 
            // } 
            // var index = 0; 
            // while (true) { 
                // var tempUserItem = CServerItem.get().GetTableUserItem(index); 
                // index++; 
                // if (!tempUserItem) { 
                    // break; 
                // } 
                // if (meItem.GetTableID() != tempUserItem.GetTableID()) { 
                    // continue; 
                // } 
                // if (tempUserItem.GetUserStatus() == Define.US_LOOKON) { 
                    // continue; 
                // } 
                // if (tempUserItem.GetUserID() == meItem.GetUserID()) { 
                    // continue; 
                // } 
                // var tempPlayer = this.createPlayer(tempUserItem); 
                // this.addGamePlayerToList(tempPlayer); 
                // Global.print("GameBase OnSocketSubMatchListBack tempUserItem =  " + JSON.stringify(tempUserItem)); 
                // this.onUserEnter(tempUserItem); 
            // } 
        // } 
        // switch (data.cbState) { 
            // case enMatchTableStatus.MatchStatus_Start: { 
                // this.sendStartReq(); 
                // break; 
            // } 
            // case enMatchTableStatus.MatchStatus_Success: { 
                // this.sendReady(); 
                // break; 
            // } 
            // default: 
                // break; 
        // } 
        // return true; 
    }

    onEventUserEnter (clientUserItem: any, bLookonUser: any, kindID: any) {
        // Global.print("GameBase onEventUserEnter 用户进入   TableID = " + clientUserItem.GetTableID()); 
        // var player = this.getGamePlayerByUserItem(clientUserItem); 
        // if (player) { 
            // player.upPlayerInfo(); 
            // this.updateAccountHttpIP(clientUserItem.GetUserID()); 
            // return; 
        // } 
        // var meItem = CServerItem.get().GetMeUserItem(); 
        // if (!meItem) { 
            // return; 
        // } 
        // if (meItem.GetTableID() != clientUserItem.GetTableID()) { 
            // return; 
        // } 
        // if (meItem.GetUserStatus() == Define.US_LOOKON) { 
            // return; 
        // } 
        // if (meItem.GetUserID() == clientUserItem.GetUserID()) { 
            // this.m_SelfPlayer = this.createPlayer(clientUserItem); 
            // this.initGameChair(); 
            // if (this.m_SelfPlayer) { 
                // this.addGamePlayerToList(this.m_SelfPlayer); 
            // } 
            // if (!this.isSearcheTableGame()) { 
                // this.LocalPlayerEnter(); 
            // } 
            // this.upSelfPlayerInfo(); 
            // if (this.isSearcheTableGame()) { 
                // return; 
            // } 
            // var index = 0; 
            // while (true) { 
                // var tempUserItem = CServerItem.get().GetTableUserItem(index); 
                // index++; 
                // if (!tempUserItem) { 
                    // break; 
                // } 
                // if (meItem.GetTableID() != tempUserItem.GetTableID()) { 
                    // continue; 
                // } 
                // if (tempUserItem.GetUserStatus() == Define.US_LOOKON) { 
                    // continue; 
                // } 
                // if (tempUserItem.GetUserID() == clientUserItem.GetUserID()) { 
                    // continue; 
                // } 
                // var tempPlayer = this.createPlayer(tempUserItem); 
                // this.addGamePlayerToList(tempPlayer); 
            // } 
        // } else { 
            // if (this.m_SelfPlayer) { 
                // if (this.isSearcheTableGame()) { 
                    // return; 
                // } 
                // var tempPlayer = this.createPlayer(clientUserItem); 
                // this.addGamePlayerToList(tempPlayer); 
                // this.onUserEnter(clientUserItem); 
            // } 
        // } 
        // for (let i = 0; i < this._leaveChairID.length; ++i) { 
            // if (clientUserItem.GetChairID() == this._leaveChairID[i]) { 
                // this._leaveChairID.splice(i, 1); 
                // break; 
            // } 
        // } 
    }

    onEventUserLeave (clientUserItem: any, bLookonUser: any) {
        // Global.print("GameBase onEventUserLeave 用户离开  "); 
        // var player = this.getGamePlayerByUserItem(clientUserItem); 
        // if (this.isSelf(player)) { 
            // this.upSelfPlayerInfo(); 
        // } 
        // if (player) { 
            // this.removeGamePlayerToList(player); 
            // this.deletePlayer(player); 
            // this._leaveChairID.push(clientUserItem.GetChairID()); //把离开用户的椅子ID保存起来 
        // } 
        // this.onUserLeave(clientUserItem, player); 
    }

    onUserEnter (clientUserItem: any) {
    }

    onUserLeave (clientUserItem: any) {
    }

    upPlayerInfo (clientUserItem: any) {
    }

    upPlayerState (clientUserItem: any) {
    }

    upPlayerHead (clientUserItem: any) {
    }

    getRecommandServerItemByNowMoney (myMoney: any) {
        // let destServer = null; 
        // let serverList = cc.vv.serverListData.getGameServerItem(); 
        // for (let i in serverList) { 
            // let server = serverList[i]; 
            // if (server.KindID == this._gameServerItem.KindID) { 
                // if (server.EnterScore <= myMoney) { 
                    // if (destServer == null || destServer.EnterScore < server.EnterScore) { 
                        // destServer = server; 
                    // } 
                // } 
            // } 
        // } 
        // if (destServer && this._gameServerItem.ServerID == destServer.ServerID) { 
            // destServer = null; 
        // } 
        // this._recommandServerItem = destServer; 
        // return destServer; 
    }

    onChangeRoom () {
        // this.setChangeRoomState(true); 
        // if (this._recommandServerItem) { 
            // let homeScene = cc.vv.GetHallScript(); 
            // if (homeScene) { 
                // homeScene.delayEnterRoom(this._recommandServerItem); 
            // } 
        // } 
    }

    showGiveUpRecommandTips () {
        // if (cc.vv.config.ReviewApk) return; 
        // let recommNode = this.node.getChildByName("RecommTipNode"); 
        // if (recommNode) { 
            // let homeScene = cc.vv.GetHallScript(); 
            // let rebat = 0; 
            // if (homeScene && homeScene.GetRoomRebate) { 
                // rebat = homeScene.GetRoomRebate(this._recommandServerItem.KindID, this._recommandServerItem.SortID); 
            // } 
            // recommNode.active = true; 
            // recommNode.removeAllChildren(); 
            // UIHelper.loadRes("GamePrefabs/Public/RecommendNode", cc.Prefab, (prefab) => { 
                // let node = cc.instantiate(prefab); 
                // node.parent = recommNode; 
                // node.getComponent("RecommandNode").show(Global.formatString2Score(this._recommandServerItem.CellScore), rebat, () => { 
                    // this.hideGiveUpRecommandTips(); 
                // }, () => { 
                    // this.onChangeRoom(); 
                // }); 
            // }); 
        // } 
    }

    hideGiveUpRecommandTips () {
        // let recommNode = this.node.getChildByName("RecommTipNode"); 
        // if (recommNode) { 
            // recommNode.removeAllChildren(); 
            // recommNode.active = false; 
        // } 
    }

    onEventUserScore (clientUserItem: any, bLookonUser: any) {
        // Global.print("GameBase onEventUserScore 用户积分  "); 
        // if (bLookonUser) { 
            // return; 
        // } 
        // var player = this.getGamePlayerByUserItem(clientUserItem); 
        // if (player) { 
            // player.setUserItem(clientUserItem); 
            // player.upPlayerInfo(); 
        // } 
        // this.upPlayerInfo(clientUserItem); 
    }

    onEventUserStatus (clientUserItem: any, bLookonUser: any) {
        // Global.print("GameBase onEventUserStatus 用户状态  "); 
        // if (bLookonUser) { 
            // return; 
        // } 
        // var player = this.getGamePlayerByUserItem(clientUserItem); 
        // if (player) { 
            // player.setUserItem(clientUserItem); 
            // player.upPlayerState(); 
        // } 
        // this.upPlayerState(clientUserItem); 
    }

    onEventUserAttrib (clientUserItem: any, bLookonUser: any) {
        // Global.print("GameBase onEventUserAttrib 用户属性  "); 
        // if (bLookonUser) { 
            // return; 
        // } 
        // var player = this.getGamePlayerByUserItem(clientUserItem); 
        // if (player) { 
            // player.setUserItem(clientUserItem); 
            // player.upPlayerInfo(); 
        // } 
        // this.upPlayerInfo(clientUserItem); 
    }

    onEventCustomFace (clientUserItem: any, bLookonUser: any) {
        // Global.print("GameBase onEventCustomFace 用户头像  "); 
        // if (bLookonUser) { 
            // return; 
        // } 
        // var player = this.getGamePlayerByUserItem(clientUserItem); 
        // if (player) { 
            // player.setUserItem(clientUserItem); 
            // player.upPlayerInfo(); 
        // } 
        // this.upPlayerInfo(clientUserItem); 
    }

    onEventGpsInfo (GpsInfo: any) {
        // Global.print("展示GPS::"); 
        // Global.print(GpsInfo); 
        // Global.print(JSON.stringify(GpsInfo)); 
        // Global.print("onEventGpsInfo::" + this._gameState); 
        // this._GPSInfo = GpsInfo; 
        // this.refreshGpsInfo(); 
        // if (GpsInfo.length > 1 && this._gameState == 0) { //是否需要主动弹出GPS 
            // for (let i = 0; i < GpsInfo.length; ++i) { 
                // var kgps1 = GpsInfo[i].kGps; 
                // for (let j = i + 1; j < GpsInfo.length; ++j) { 
                    // var kgps2 = GpsInfo[j].kGps; 
                    // var seemKgpsCount = 0; 
                    // var bAddKgps1 = true; 
                    // var bAddKgps2 = true; 
                    // for (let n = 0; n < this._gpsRecord.length; ++n) { 
                        // if (kgps1 == this._gpsRecord[n]) { 
                            // seemKgpsCount++; 
                            // bAddKgps1 = false; 
                        // } 
                        // if (kgps2 == this._gpsRecord[n]) { 
                            // seemKgpsCount++; 
                            // bAddKgps2 = false; 
                        // } 
                    // } 
                    // if (bAddKgps1) { 
                        // this._gpsRecord.push(kgps1); 
                    // } 
                    // if (bAddKgps2) { 
                        // this._gpsRecord.push(kgps2); 
                    // } 
                // } 
            // } 
        // } 
    }

    onEventGameRecord (data: any) {
    }

    getBetDrawInfoNet (data: any) {
    }

    refreshGpsInfo () {
        // if (this._GpsInfoNode) { 
            // this._GpsInfoNode.getComponent("GpsNodeJS").refreshGpsInfo(); 
        // } 
    }

    canShowGps () {
        // return false; 
    }

    showGpsInfo () {
        // return; 
        // var self = this; 
        // if (!this.canShowGps()) return; 
        // cc.resources.load("GamePrefabs/Public/GPSNode", cc.Prefab, function (err, prefab) { 
            // if (!self._GpsInfoNode) { 
                // self._GpsInfoNode = cc.instantiate(prefab); 
                // self._GpsInfoNode.parent = self.node; 
                // self._GpsInfoNode.zIndex = (100); 
                // self._GpsInfoNode.active = false; 
            // } 
            // self._GpsInfoNode.getComponent("GpsNodeJS").showGpsInfo(self); 
        // }); 
    }

    onSocketSubPrivateRoomInfo (netInfo: any) {
        // Global.print("GameBase onSocketSubPrivateRoomInfo  私人 "); 
    }

    onSocketSubPrivateEnd (netInfo: any) {
        // Global.print("GameBase onSocketSubPrivateEnd  私人 "); 
    }

    onSocketSubPrivateDismissInfo (netInfo: any) {
        // Global.print("GameBase onSocketSubPrivateDismissInfo  私人 "); 
    }

    OnSocketSubCreateJoinPyqNotify (netInfo: any) {
        // Global.print("GameBase OnSocketSubCreateJoinPyqNotify  私人 " + netInfo); 
    }

    onSocketSubGoldRoomInfo (data: any) {
        // Global.print("GameBase onSocketSubGoldRoomInfo   "); 
    }

    onSocketSubMatchInfo (netInfo: any) {
        // Global.print("GameBase onSocketSubMatchInfo  比赛场 "); 
    }

    onSocketSubMatchResult (netInfo: any) {
        // Global.print("onSocketSubMatchResult  比赛场 "); 
    }

    onSocketSubMatchOverInfo (netInfo: any) {
        // Global.print("GameBase onSocketSubMatchOverInfo  比赛场 "); 
    }

    onSocketSubMatchScore (netInfo: any) {
        // Global.print("GameBase onSocketSubMatchScore  比赛场 "); 
    }

    onSocketSubMatchRounds (netInfo: any) {
        // Global.print("GameBase onSocketSubMatchRounds  比赛场 "); 
    }

    OnSocketSubUserInsureInfo (pNetInfo: any) {
    }

    OnSocketSubUserInsureSuccess (pNetInfo: any) {
    }

    OnSocketSubUserInsureFailure (pNetInfo: any) {
    }

    revTalk (data: any) {
        // Global.print("GameBase revTalk  "); 
    }

    backKey () {
        // Global.print("GameBase backKey  "); 
    }

    OnEventRoomDataBase (data: any) {
        // Global.print("GameBase onEventGameMessage 彩云阁房间消息  "); 
    }

    onGameServerItem (gameServerItem: any) {
        // Global.print("GameBase onGameServerItem"); 
        // this._gameServerItem = gameServerItem; 
    }

    getGameKind () {
        // return this._gameServerItem ? this._gameServerItem.KindID : 0; 
    }

    addGamePlayerToList (player: any) {
        // Global.print("GameBase addGamePlayerToList::"); 
        // var item = player.getUserItem(); 
        // if (!this.getGamePlayerByUserItem(item)) { 
            // this.m_Players.push(player); 
        // } 
        // player.playerEnter(); 
        // player.upPlayerInfo(); 
        // player.upPlayerState(); 
        // this.updateAccountHttpIP(player.getUserID()); 
    }

    getGamePlayerList () {
        // this.m_Players.sort(function (a, b) { 
            // return b.getPrivateScore() - a.getPrivateScore(); 
        // }); 
        // return this.m_Players; 
    }

    updateAccountHttpIP (userID: any) {
    }

    onCGPIndividualOperateResult (obj: any) {
        // Global.print("GameBase onCGPIndividualOperateResult!"); 
        // if (obj.ResultCode > 0) { 
            // Global.print("onCGPIndividualOperateResult::" + Global.gbk2Utf8(obj.DescribeString)); 
            // topTipMsg.showTopTipMsg(Global.gbk2Utf8(obj.DescribeString)); 
        // } 
    }

    onGPAccountInfoHttpIP (kNetInfo: any) {
        // Global.print("GameBase onGPAccountInfoHttpIP!  kNetInfo.UserID = " + kNetInfo.UserID); 
        // var player = this.getPlayerByUserID(kNetInfo.UserID); 
        // if (!player) { 
            // return; 
        // } 
        // var clientUserItem = player.getUserItem(false); 
        // if (!clientUserItem) { 
            // return; 
        // } 
        // var userInfo = clientUserItem.GetUserInfo(); 
        // userInfo.szLogonIP = kNetInfo.LogonIP; 
        // userInfo.szHeadHttp = kNetInfo.HeadHttp; 
        // userInfo.szNickName = kNetInfo.NickName; 
        // userInfo.szUnderWrite = Global.gbk2Utf8(kNetInfo.AutoGraph); 
        // this.upPlayerHead(clientUserItem); 
        // this.upPlayerInfo(clientUserItem); 
    }

    isSelf (player: any) {
        // if (!this.m_SelfPlayer) { 
            // return false; 
        // } 
        // if (!player) { 
            // return false; 
        // } 
        // if (this.m_SelfPlayer.getUserID() != player.getUserID()) { 
            // return false; 
        // } 
        // return true; 
    }

    removeGamePlayerToList (player: any) {
        // var index = this.m_Players.indexOf(player); 
        // if (index == -1) { 
            // return; 
        // } 
        // if (this.isSelf(player)) { 
            // this.m_SelfPlayer = null; 
        // } 
        // this.m_Players.splice(index, 1); 
        // player.playerLeave(); 
        // player.setUserItem(null); 
    }

    deletePlayer (Player: any) {
    }

    createPlayer (clientUserItem: any) {
        // var player = new GamePlayer; 
        // player.setUserItem(clientUserItem); 
        // return player; 
    }

    getGamePlayerByUserItem (clientUserItem: any) {
        // if (!clientUserItem) 
            // return null; 
        // return this.getPlayerByUserID(clientUserItem.GetUserID()); 
    }

    getPlayerByChairID (chairID: any) {
        // for (let index = 0; index < this.m_Players.length; index++) { 
            // const element = this.m_Players[index]; 
            // if (element.getChairID() == chairID) { 
                // return element; 
            // } 
        // } 
        // return null; 
    }

    getPlayerByUserID (userID: any) {
        // if (this.m_Players) { 
            // for (let index = 0; index < this.m_Players.length; index++) { 
                // const element = this.m_Players[index]; 
                // if (element.getUserID() == userID) { 
                    // return element; 
                // } 
            // } 
        // } 
        // return null; 
    }

    getSelfPlayer () {
        // return this.m_SelfPlayer; 
    }

    getGPSInfo () {
        // return this._GPSInfo; 
    }

    AutoReady () {
        // return false; 
    }

    isSearcheTableGame () {
        // return false; 
    }

    AutoSitDown () {
        // return true; 
    }

    LocalPlayerEnter () {
        // this.startReq(); 
        // return; 
    }

    upSelfPlayerInfo () {
        // return; 
    }

    updataTaskProgress (taskList: any) {
        // return; 
    }

    startReq () {
        // if (this.isSearcheTableGame()) { 
            // this.sendStartReq(); 
        // } else if (this.AutoReady()) { 
            // this.sendReady(); 
        // } 
    }

    sendReady () {
        // if (CServerItem.get()) { 
            // Global.print("发送准备"); 
            // CServerItem.get().SendUserReady(null); 
        // } 
    }

    sendStartReq () {
        // if (CServerItem.get()) { 
            // CServerItem.get().sendStartReq(null); 
            // CServerItem.get().resetUseritem(); 
            // this.clearInfo(); 
            // Global.print("发送匹配"); 
            // var meItem = CServerItem.get().GetMeUserItem(); 
            // if (meItem) { 
                // var pUserInfo = meItem.GetUserInfo(); 
                // pUserInfo.wTableID = Define.INVALID_TABLE; 
                // pUserInfo.wChairID = Define.INVALID_CHAIR; 
            // } 
        // } 
    }

    SendGameSocketData (s: any, data: any) {
        // if (CServerItem.get()) { 
            // var dataView = this.makeXieYi(ProtocolGameServer.MDM_GF_GAME, s, data); 
            // CServerItem.get().SendSocketData(ProtocolGameServer.MDM_GF_GAME, s, dataView); 
        // } 
    }

    SendPrivteSocketData (s: any, data: any) {
        // if (CServerItem.get()) { 
            // var dataView = this.makeXieYi(ProtocolGameServer.MDM_GR_PRIVATE, s, data); 
            // CServerItem.get().SendSocketData(ProtocolGameServer.MDM_GR_PRIVATE, s, dataView); 
        // } 
    }

    SendFrameSocketData (s: any, data: any) {
        // Global.print(s) 
        // if (CServerItem.get()) { 
            // var dataView = this.makeXieYi(ProtocolGameServer.MDM_GF_FRAME, s, data); 
            // CServerItem.get().SendSocketData(ProtocolGameServer.MDM_GF_FRAME, s, dataView); 
        // } 
    }

    getGameRecord () {
        // this.SendFrameSocketData(ProtocolGameServer.SUB_GF_QUERY_GAME_RECORD); 
    }

    getJackpotRecord () {
        // this.SendFrameSocketData(ProtocolGameServer.SUB_GF_QUERY_JACKPOT_RECORD); 
    }

    getSubgameRanking (sortID=0, limitNum=50) {
        // var tSortID = sortID; 
        // if(sortID == 0){ 
            // tSortID = this._gameServerItem.SortID;//this._recommandServerItem.SortID; 
        // } 
        // let arrayBuffer = new ArrayBuffer(8 + 1 + 4); 
        // var dataView = new DataView(arrayBuffer); 
        // dataView.pos = 8; 
        // Global.SetUint8(dataView, tSortID); 
        // Global.SetUint32(dataView, limitNum); 
        // CServerItem.get().SendSocketData(ProtocolGameServer.MDM_GF_FRAME, ProtocolGameServer.SUB_GF_QUERY_SUBGAME_RANKING, dataView); 
    }

    getBetDrawInfo () {
        // if (!this.m_CGPFSActivity) { 
            // this.m_CGPFSActivity = new CGPFSActivity({ URL: cc.vv.config.Address, Port: cc.vv.config.Port }); 
            // this.m_CGPFSActivity.setMissionSink(this); 
        // } 
        // this.m_CGPFSActivity.getBetDrawInfo(); 
    }

    makeXieYi (m: any, s: any, data: any) {
        // return null; 
    }

    isPYQType () {
        // if (this._infoPrivateRoom) { 
            // return this._infoPrivateRoom.RoomType; 
        // } 
        // return false; 
    }

    getPlayCount () {
        // if (this._infoPrivateRoom) { 
            // return this._infoPrivateRoom.PlayCout; 
        // } 
        // return 0; 
    }

    getPlayTotalCount () {
        // if (this._infoPrivateRoom) { 
            // return this._infoPrivateRoom.PlayTotal; 
        // } 
        // return 0; 
    }

    setPersonCnt (personcnt: any) {
        // this._gamePersonCnt = personcnt; 
    }

    getPersonCnt () {
        // if (this._infoPrivateRoom) { 
            // return this._infoPrivateRoom.GameTypeIdex; 
        // } else { 
            // return this._gamePersonCnt; 
        // } 
    }

    getRoomId () {
        // if (this._infoPrivateRoom) { 
            // return this._infoPrivateRoom.RoomNum; 
        // } else { 
            // return this._roomNum 
        // } 
    }

    setRoomNum (roomNum: any) {
        // this._roomNum = roomNum 
    }

    getRoomRule () {
        // if (this._infoPrivateRoom) { 
            // return this._infoPrivateRoom.GameRuleIdex; 
        // } else { 
            // return this._ruleIdex 
        // } 
    }

    setRuleIdex (ruleIdex: any) {
        // this._ruleIdex = ruleIdex 
    }

    hasRule (rule: any) {
        // var ruleRoom = this.getRoomRule(); 
        // return (ruleRoom & rule); 
    }

    setCellScore (cellScore: any) {
        // this._cellScore = cellScore 
    }

    getCellScore () {
        // return this._cellScore 
    }

    sendTalkDefineSocketData (s: any, data: any) {
        // if (CServerItem.get()) { 
            // var dataView = this.makeXieYi(ProtocolGameServer.MDM_GF_FRAME, s, data); 
            // CServerItem.get().SendSocketData(ProtocolGameServer.MDM_GF_FRAME, s, dataView); 
        // } 
    }

    OnSocketSubPropertyTrumpet (data: any) {
        // Global.print("收到喇叭消息::"); 
        // Global.print(data); 
        // var self = this; 
        // cc.resources.load("GamePrefabs/Public/NoticeNode", cc.Prefab, function (err, prefab) { 
            // if (!self._NoticeNode) { 
                // self._NoticeNode = cc.instantiate(prefab); 
                // self._NoticeNode.parent = self.node; 
                // self._NoticeNode.zIndex = (999); 
            // } 
            // self._NoticeNode.getComponent("NoticeNodeJS").pushNotice(data.NickName + ":" + data.MsgContent); 
        // }); 
    }

    initGameChair () {
    }

    OnSocketSubBroadcast (data: any) {
    }

    useProp (propID: any, num: any, targetUser: any, callFun: any) {
        // var selfPlayer = this.getSelfLocalPlayer(); 
        // if (!selfPlayer) { 
            // return; 
        // } 
        // this._usePropCallFun = callFun; 
        // var data = null; 
        // var trk = cc.vv.globalUserInfo.getUserPropById(propID); 
        // let config = propConfig.getPropConfig(propID); 
        // if (trk && trk.dwPropNum > 0) { 
            // data = { dwPropID: propID, dwPropNum: num, dwTargetUserID: targetUser }; 
        // } else if (config.type == propConfig.propType.Prop_Type_Meme) { // 游戏内互动道具  
            // data = { dwPropID: propID, dwPropNum: num, dwTargetUserID: targetUser }; 
        // } 
        // if (data) { 
            // var dataView = ProtocolGameServer.CMD_GR_C_UseProp.makeData(data); 
            // if (CServerItem.get()) { 
                // CServerItem.get().SendSocketData(ProtocolGameServer.MDM_GR_USER, ProtocolGameServer.SUB_GR_PROPERTY_BUY, dataView); 
            // } 
        // } 
    }

    showGoldRelief (data: any) {
    }

    LackOfGoldWillExitGame (type: any) {
        // if(cc.vv.config.ReviewApk) {return;} 
    }

    showLowLackMoney () {
        // if(cc.vv.config.ReviewApk) {return;} 
        // cc.vv._lackMoneyType = "low"; 
        // if(this.isBet) {this.isBet = false;} 
        // lackMoney.showLackMoney(this, ()=>{ 
            // UIHelper.showWaitNode("loadResSingle", "") 
            // cc.vv.GetHallScript().showBuyGold(()=>{ 
                // this.backHome(); 
                // this.exitGame(); 
            // }); 
        // }, ()=>{ 
            // lackMoney.hideLackMoney(); 
        // }); 
    }

    showHeadInfo (player: any) {
        // if (player != null) { 
            // var selfPlayer = this.getSelfLocalPlayer(); 
            // if (!selfPlayer || !player.getUserItem() || this.isSelf(player)) { 
                // return; 
            // } 
            // var self = this; 
            // cc.resources.load("GamePrefabs/Public/GameHeadInfo", cc.Prefab, function (err, prefab) { 
                // if (!self._GameHeadInfo) { 
                    // self._GameHeadInfo = cc.instantiate(prefab); 
                    // self._GameHeadInfo.parent = self.node; 
                    // var GameHeadInfoJS = self._GameHeadInfo.getComponent("GameHeadInfo"); 
                    // if (!GameHeadInfoJS) { 
                        // self._GameHeadInfo.addComponent("GameHeadInfo"); 
                    // } 
                // } 
                // self._GameHeadInfo.getComponent("GameHeadInfo").show(player); 
            // }); 
        // } 
    }

    setGameState (state: any) {
    }

    isPlaying () {
        // return false; 
    }

    backHome () {
    }

    exitGameWhenPlaying () {
        // if (!this.isPlaying()) { 
            // this.backHome(); 
            // this.exitGame(); 
        // } else { 
            // topTipMsg.showTopTipMsg(LanguageKey.Public.exitGame); 
        // } 
    }

    getLocalPlayerByChairId (chairId: any) {
        // return null; 
    }

    getLocalPlayerByUserID (userID: any) {
        // return null; 
    }

    getBankerPlayer () {
        // return null; 
    }

    getSelfLocalPlayer () {
        // return null; 
    }

    fillCurrentGameServerItem () {
        // var serverItem = []; 
        // var currentGame = Global.getLocalStorageVaule("GoldCurrentGame", "DDZ"); 
        // var curKindID = GameConstant.getGameKindIdByKey(currentGame); 
        // for (var i in cc.vv.serverListData.getGameServerItem()) { 
            // if (cc.vv.serverListData.getGameServerItem()[i].KindID == curKindID 
                // && cc.vv.serverListData.getGameServerItem()[i].ServerType == 0x0001) { 
                // serverItem.push(cc.vv.serverListData.getGameServerItem()[i]); 
            // } 
        // } 
        // return serverItem; 
    }

    onEnterGameAgain () {
        // var serverItem = this.fillCurrentGameServerItem(); 
        // var game = Global.getLocalStorageVaule("GoldCurrentGame", "DDZ"); 
        // Global.print("onEnterGameAgain GoldCurrentGame: " + game); 
        // var ServerID = Global.getLocalStorageVaule(game + "gameLevel", 0); 
        // Global.print("onEnterGameAgain  ServerID: " + ServerID); 
        // Global.print("onEnterGameAgain   serverItem" + JSON.stringify(serverItem)); 
        // var gameServer; 
        // if (serverItem.length > 0) { 
            // for (let i = 0; i < serverItem.length; ++i) { 
                // if (serverItem[i].ServerID == ServerID) { 
                    // gameServer = serverItem[i]; 
                // } 
            // } 
        // } 
        // Global.print("onEnterGameAgain   gameServer" + JSON.stringify(gameServer)); 
        // if (gameServer) { 
            // UIHelper.showWaitNode("loadResSingle", ""); 
            // GameManagerBase.Instance().connectGameServer(gameServer); 
        // } 
    }

    onEventJackpotRecord (data: any) {
    }

    onEventSubgameRanking (data: any) {
        // this.analyze_SubgameRanking(data); 
    }

    onSocketHorseMessage (data: any) {
        // if(cc.vv.config.ReviewApk) {return;} 
        // if(this.node.getChildByName("notice1") == null) {return;} 
        // Global.print(data) 
        // var str = data.szMessage; 
        // var list = str.split('##'); 
        // if(this.getGameKind() == list[0]) { 
            // var rewardTxt = ['', 'jackpot']; 
            // var gameinfo = GameConstant.getGameUiInfoByKindId(list[0]); 
            // var sstr =`Player <color=#65c7ff>${list[2]}</color>  win a reward ${rewardTxt[list[1]]} in game <color=#00ff00>${gameinfo.en_name}</color> ,  win <color=#fff21a>${LanguageKey.t("public.label_goldFlag2")}${(list[3]/100).toFixed(2)}</color>`; 
            // this.marqueueArr.push(sstr); 
            // if(!this.updateMaring) { 
                // this.updateMaring = true; 
                // this.schedule(this.updateMarqueue); 
            // } 
            // if(this.delayMarqueueTime <= 0) { 
                // this.showNextMar(); 
            // } 
        // } 
    }

    updateMarqueue (dt: any) {
        // if(this.delayMarqueueTime > 0) { 
            // this.delayMarqueueTime -= dt; 
            // let noticeNode = this.node.getChildByName("notice1"); 
            // let noticeLabel = noticeNode.getChildByName("Mask").getChildByName("label_notice"); 
            // noticeLabel.x -= dt*100; 
            // if(noticeLabel.x + noticeLabel.width < -300) { 
                // noticeNode.active = false; 
            // } 
        // }else{ 
            // if(this.marqueueArr.length <= 0) {return;} 
            // this.showNextMar(); 
        // } 
    }

    showNextMar () {
        // var kStr = this.marqueueArr.shift(); 
        // let noticeNode = this.node.getChildByName("notice1"); 
        // let noticeLabel = noticeNode.getChildByName("Mask").getChildByName("label_notice"); 
        // noticeNode.active = true; 
        // noticeLabel.x = 300; 
        // if(noticeLabel.getComponent(cc.RichText)) { 
            // noticeLabel.getComponent(cc.RichText).string = kStr; 
        // }else{ 
            // noticeLabel.getComponent(cc.Label).string = kStr; 
        // } 
        // this.delayMarqueueTime = 15; 
    }

    OnSocketSubRedPacketInfo (data: any) {
    }

    sendGameAudioData (chairID: any) {
        // let dv = AudioRecord.getAudioData(chairID); 
        // this.CServerItem.SendSocketData(ProtocolGameServer.MDM_GF_FRAME, ProtocolGameServer.SUB_GR_TABLE_VOICE, dv); 
    }

    revVoice (data: any) {
        // AudioRecord.saveAudioPlay(data, this.myChairID); 
    }

    updateUserScore (score: any) {
    }

    analyze_SubgameRanking (dataview: any) {
        // var dataList = {}; 
        // dataview.pos = 0; 
        // dataList.selfRanking = Global.GetUint16(dataview); 
        // dataList.selfUserID = Global.GetUint32(dataview); 
        // dataList.selfNickname = Global.testGDK2UTF8(Global.Read2String(dataview)); 
        // dataList.selfIcons = Global.Read2String(dataview); 
        // dataList.selfCellScore = Global.GetInt32(dataview); 
        // dataList.selfMultiple = Global.GetInt32(dataview); 
        // dataList.selfTotalScore = Global.GetInt32(dataview); 
        // dataList.selfDataTime = Global.Read2Time(dataview); 
        // dataList.wRankList = []; 
        // dataList.wRankListLength = Global.GetUint32(dataview); 
        // Global.print("排行榜数组长度"+dataList.wRankListLength); 
        // for(let i = 0; i < dataList.wRankListLength; i++){ 
            // dataList.wRankList[i] = {}; 
            // dataList.wRankList[i].nickname = Global.testGDK2UTF8(Global.Read2String(dataview)); 
            // dataList.wRankList[i].icons = Global.Read2String(dataview); 
            // dataList.wRankList[i].cellScore = Global.GetInt32(dataview); 
            // dataList.wRankList[i].multiple = Global.GetInt32(dataview); 
            // dataList.wRankList[i].totalScore = Global.GetInt32(dataview); 
            // dataList.wRankList[i].dataTime = Global.Read2Time(dataview); 
        // } 
        // let rankEvent = new cc.Event.EventCustom("rankingData", true);//创建自定义事件 
        // let jsonData = {data:dataList}; 
        // rankEvent.setUserData(jsonData);    //设置自定义事件中包含的数据 
        // this.node.dispatchEvent(rankEvent); 
        // return dataList; 
    }

}
