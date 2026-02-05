/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { BaseFrame } from "../../../../Script/BaseFrame";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
// import { CMD_FIRSTPAY_SC } from "../../../../Script/Head/CMD_Bank";
import { DBO_SysMessageResult } from "../../../../Script/Head/CMD_Property";
// import { BankFrame } from "../../../../Script/Model/BankFrame";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { GlobalUserItem, LogonInfo } from "../../../../Script/Model/GlobalUserItem";
import { PropertyFrame } from "../../../../Script/Model/PropertyFrame";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";

import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr, HttpMgrType, ReadyState } from "../../../../Script/Net/HttpMgr";
import { HallDataMgr, HallHttpDataMgr } from "../External/HallDataMgr";
import { HallHttpMgr } from "../External/HallHttpMgr";
import { Announcement } from "../Hall/Announcement";
// import { Hall_Animation } from "../Hall/Hall_Animation";
import { MailCaLayer } from "../Hall/MailCaLayer";
import { RoomTop } from "../Hall/RoomTop";
// import { HallFrame } from "../Model/HallFrame";
import { HUITYPE, PersistRootMgr } from "../public/PersistRootMgr";
import { GameListLayer } from "./GameListLayer";
import { WkdaysVpLa } from "../Hall/wkdsz/WkdaysVpLa";
// import { md5 } from "../../../../Script/External/md5";
import WebGameRoom from "./WebGameRoom";
// import { posix } from "path";
import HallWebGame from "../Hall/HallWebGame";
import FirstRecharge from "../Hall/FirstRecharge";
import HallGetCash from "../Hall/HallGetCash";
// import { publicDecrypt } from "crypto";
import { RoomListLayer } from "./RoomListLayer";
import { _decorator, Component, instantiate, Layout, Prefab, Sprite, Node, v3, log, sys, assetManager, screen, Camera, view, macro, Canvas, size, ResolutionPolicy, isValid, SpriteAtlas, url, Size, math, UITransform, Scene } from "cc";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import GameTool from "../../../../Script/Game/GameTool";

import BankruptcyActLayer from "../Hall/BankruptcyActLayer";
import { BackFromGameAct } from "./BackFromGameAct";
const { ccclass, property } = _decorator;



// const { ccclass, property } = _decorator;
// @ccclass
@ccclass('PlazaLayer')
export class PlazaLayer extends Component {
	@property(Sprite)
	plaza_bg: Sprite = null;
	///////////////////////////prefab//////////////////////////
	@property(Prefab)
	gameList: Prefab = null;
	// @property(Prefab)
	// stupLa: Prefab = null;
	@property(Prefab)
	userInfoPrefab: Prefab = null;
	@property(Prefab)
	MailLayer: Prefab = null;
	// @property(Prefab)
	// roomList: Prefab = null;
	// @property(Prefab)
	// cmsharPre: Prefab = null;
	@property(Prefab)
	wfnrback: Prefab = null;
	@property(Prefab)
	shopHallLayer: Prefab = null;
	// @property(Prefab)
	// shopModifyPre: Prefab = null;
	// @property(Prefab)
	// flyChipPrefab: Prefab = null;
	@property(Prefab)
	RoomTopPrefab: Prefab = null;
	// @property(Prefab)
	// NoticeNode: Prefab = null;
	@property(Prefab)
	servicePrefab: Prefab = null;
	@property(Prefab)
	daywkconfvpPre: Prefab = null;//vip商店
	// @property(Prefab)
	// cbackLaPre: Prefab = null;//
	@property(Prefab)
	turntablePre: Prefab = null;//转盘
	// @property(Prefab)
	// signInLayer: Prefab = null;//带周卡签到
	@property(Prefab)
	signInOrdinaryLayer: Prefab = null;//正常签到
	// @property(Prefab)
	// vitePddPre: Prefab = null;//
	@property(Prefab)
	firstRegiLayer: Prefab = null;//
	// @property(Prefab)
	// shareTipsPre: Prefab = null;//
	// @property(Prefab)
	// withdrawalGuidanceLayerPre: Prefab = null;//

	// @property(Prefab)
	// agetPrefab:Prefab = null;//ag

	////////////////////////////////////
	//动态生成prefab父节点--林
	@property(Node)
	rootNode: Node = null;
	@property(Node)
	menuNode: Node = null;

	// @property(Prefab)
	// bdphonePre: Prefab = null;

	// @property(Prefab)
	// webroomPer: Prefab = null;

	// @property(Prefab)
	// webViewLayer: Prefab = null;

	@property(Prefab)
	firstChargePre: Prefab = null;

	// @property(Prefab)
	// shopRecordPre:Prefab = null;
	// @property(Prefab)
	// bankruptcyActivityPre: Prefab = null;

	// @property(Prefab)
	// limitedTimeGiftActPre: Prefab = null;

	// @property(Prefab)
	// eventCenter_per: Prefab = null;

	// @property(Prefab)
	// vipCenterLayer: Prefab = null;

	// @property(Prefab)
	// netWebGame: Prefab = null;
	// @property(Prefab)
	// tstLayerHall: Prefab = null;

	@property(Node)
	sceenTouchNode: Node = null;
	// @property(Prefab)
	// OldUserSignPre: Prefab = null;//sign
	// @property(Node)
	// RoomTop: Node;
	public RoomTop: Node = null;
	RoomTopSp: RoomTop = null;
	// @property(Node)
	// aniNode: Node;
	// public aniNode:Node = null;
	@property(Camera)
	mainCamera: Camera = null;

	@property(Prefab)
	vipNewLayer: Prefab = null;

	@property(Prefab)
	BackFromGameActPre: Prefab = null;

	// @property(SpriteAtlas)
	// vipSpritePicArr:SpriteAtlas = null;

	// @property(SpriteAtlas)
	// headSpritePicArr:SpriteAtlas = null;

	//跑马灯相关
	private tabNotice = [];
	private noticeIndex = 0;
	private showCount = 2;

	private _gameListLayer: Node = null;
	private _roomListLayer: Node = null;
	public stay_time;
	//公告界面
	public _noticeLayer = null; //公告界面，初始化之后在，之后只隐藏
	public _mailLayer = null;

	@property(Layout)
	noticeContent: Layout = null;

	private initAccount() {
		//初始化数据
		this.RoomTopSp.initAccount();
		GlobalUserItem.playGameNumber = 0;
	}

	initPrefabe() {
		// var layer = PersistRootMgr.getInstance().addCoinTips();
		// var sp:Ablic = layer.getComponent(Ablic);
		// sp.showDoubleBut("hehe",()=>{

		// },2,()=>{

		// });
		// var unEncrypted = 'xy123qw';
		// var encrypted = '';
		// var key = 0x75;
		// for (var i = 0; i < unEncrypted.length; i++) {
		// encrypted += String.fromCharCode(unEncrypted.charCodeAt(i) ^ key);
		// }
		// log("加密:"+encrypted);
		// var str = '';
		// for (var i = 0; i < encrypted.length; i++) {
		// str += (String.fromCharCode(encrypted.charCodeAt(i) ^ key));
		// }
		// log("解密:"+str);

		this.RoomTop = instantiate(this.RoomTopPrefab);
		this.menuNode.insertChild(this.RoomTop, 11);
		// this.aniNode = instantiate(this.hallAniNodePrefabe);
		// this.menuNode.insertChild(this.aniNode);

		// this._noticeLayer = instantiate(this.NoticeLayer);
		// this.node.insertChild(this._noticeLayer, 100);
		// this._noticeLayer.setPosition(v3(0, 0));
		// this._noticeLayer.active = false;

		this._mailLayer = instantiate(this.MailLayer);
		this.node.insertChild(this._mailLayer, 101);
		this._mailLayer.setPosition(v3(0, 0, 0));
		this._mailLayer.active = false;

		// if(GlobalUserItem.bGGcheck){
		// 	var layer = instantiate(this.roomList);
		// 	this.menuNode.insertChild(layer, 10);
		// 	layer.setPosition(v3(0, 0));
		// 	this._roomListLayer = layer;
		// 	this.RoomTop.active = false;
		// }else{
		// 	var nodeGameList = this.node.getChildByName("nodeGameList");
		// 	var layer = instantiate(this.gameList);
		// 	this.menuNode.insertChild(layer, 10);
		// 	layer.setPosition(v3(0, 0))
		// 	this._gameListLayer = layer;
		// }
		var layer = instantiate(this.gameList);
		this.menuNode.insertChild(layer, 10);
		layer.setPosition(v3(0))
		this._gameListLayer = layer;
	}

	// 显示游戏列表
	showGameList() {
		let gameList = GlobalUserItem.m_gameListInfo
		if (gameList) {
			this._gameListLayer.getComponent(GameListLayer).createAllGameList();
		}
	}

	RunAndarBahar() {

		let kindId = 354;
		let roomLevel = 1;
		GlobalUserItem.nClientVersion = 101122049;
		GlobalUserItem.gameKindId = kindId;
		SceneManager.getInstance().showWaitLayer();
		// 获取游戏服务器信息

		HallHttpMgr.getInstance().getGameServerInfo(kindId, roomLevel, (err, data) => {

			let rData = data["data"]
			if (rData["reconnectedState"]) {
				// todo  重连
				// 锁房间
				GlobalUserItem.dwCurEnterGameLevel = rData["serverLevel"];
				let hostAddr = rData["svrAddr"]
				let gamePort = rData["svrPort"]
				GlobalUserItem.gameServerAddr = hostAddr;
				GlobalUserItem.gameServerPort = gamePort;

				BaseFrame.getInstance().onCreateSocketNew(hostAddr, gamePort);
			} else {
				let hostAddr = rData["svrAddr"]
				let gamePort = rData["svrPort"]
				GlobalUserItem.gameServerAddr = hostAddr;
				GlobalUserItem.gameServerPort = gamePort;
				// connect gameServer
				// todo 一些处理吧
				BaseFrame.getInstance().onCreateSocketNew(hostAddr, gamePort);
			}
			SceneManager.getInstance().hideWaitLayer();
		})
	}
	protected onLoad(): void {
		log("[PlazaLayer] onLoad")
		ExternalFun.reqFullScreen()
		// ExternalFun.setSpriteCacheToMap("Hall_vipHeadFrame", this.vipSpritePicArr);
		// ExternalFun.setSpriteCacheToMap("Hall_headFrame", this.headSpritePicArr)
	}

	start() {
		SceneManager.getInstance().hideWaitLayer()
		// GlobalUserItem.bGGcheck = 0;
		// 控制是否自动登录 登录成功后 进入游戏,下次自动用游客登陆
		log("[tangligen] plazaLayer start")
		// setTimeout(() => {
		// 	log("[tangligen] macro.ORIENTATION_LANDSCAPE")
		// 	view.setOrientation(macro.ORIENTATION_LANDSCAPE)
		// }, 500);
		// AudioPlay.getInstance().resumeMusic()
		AudioPlay.getInstance().stopMusic()
		ExternalFun.getInstance().ScreenResize();
		ExternalFun.mainCamera = this.mainCamera;
		GlobalUserItem.SCENE_TAG = PublicDefine.SCENE_TAG_HALL;
		sys.localStorage.setItem("auto_logon" + MultiPlatform.getInstance().getAndroidID(), "1")
		if (1 == GlobalUserItem.bGGcheck) {
			//进入a面
			this.RunAndarBahar();
			return;
		} else {
			//播放背景音乐
			GlobalUserItem.LoadData();

			// AudioPlay.getInstance().playMusic("sound/plaza/BACK");
			this.stay_time = new Date();
			SceneManager.getInstance().currGameSceneScript = this;
			this.initPrefabe();
			this.RoomTopSp = this.RoomTop.getComponent(RoomTop);
			this.RoomTopSp.setHallSp(this);
			// Hall_Animation.getInstance().setHallSp(this);
			//释放上次运行游戏的资源
			//这个导致withdrawLayer错误 先屏蔽--------------------林
			//SceneManager.getInstance().releaseGameRes();

			//初始化游戏列表
			this.showGameList();
			//初始化数据
			this.initAccount();
			//创建头像
			this.onUpdataFace(null);


			// HallDataMgr.getInstance().setClientUserInfo(GlobalUserItem.clientUser);

			// 添加监听
			this.addEvent()

			GameFrameEngine.getInstance().onTaskLoad();
			//适配 first exit fullScreen ?
			// test
			// view.off("canvas-resize")
			// ExternalFun.designFit();
			// todo
			// view.setResizeCallback()
			// this.node.getComponent(Canvas).alignCanvasWithScreen = true
			//首次登陆置为false
			GlobalUserItem.firstLogon = false;
			GameFrameEngine.getInstance().m_bSendOption = false;

			//初始化银行
			// BankFrame.getInstance();
			// HallFrame.getInstance();
			PropertyFrame.getInstance();
			// this.reqGetActiviyInfo(); //防止弹框重叠
			//是否拉取提现引导
			if (GlobalUserItem.bBackFromGame) {
				log("[Plazalayer][BackFrom Game] start")
				GlobalUserItem.bBackFromGame = false
				// this.queryUserWithdrawalGuidance()
				this.reqShowGamePop()
			}
			// test
			// this.requestReportPixel()

			this.reqMyVipInfo()
			this.GGCheckInitLogic();
			this.refreshTopUpAction();
			this.reqFirstRechageInfo(() => {
				this.reqShowHallPop()
			})
			// window.addEventListener('popstate', function(event) {
			// 	// 在这里处理返回操作
			// 	console.log('用户点击了返回按钮');
			// });


			// first logon and not enter
			// test
			// this.addFirstEnterPop()

			if (GlobalUserItem.isFirstLogon() && !GlobalUserItem.isAlreadyEnter && GlobalUserItem.lUserScore > 0) {

				MultiPlatform.getInstance().sendLoginPgFirst(MultiPlatform.getInstance().getAndroidID())
               	MultiPlatform.getInstance().sendPixelEvent("EVENT_COMPLETE_REGISTRATION")
				// back to hall will show again
				setTimeout(() => {
					this.RoomTopSp.setGoldNum("0")
					// 50 
					// this.addFirstEnterPop()
					// return
					if (GlobalUserItem.lUserScore == 50) {
						this.addFirstEnterPop()
					} else {
						// todo
						let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
						let retScore = GameTool.getGoldText2(GlobalUserItem.lUserScore)
						lp.getComponent(HallGetCash).setCashNum(retScore)
						lp.getComponent(HallGetCash).showLayerType(0)
					}

				}, 500);
			} else {
				this.onReloadGold()
			}
			GlobalUserItem.isAlreadyEnter = true;

			//判断是不是断线重连（锁房了退出游戏，再次进入拉回游戏）
			// if (GlobalUserItem.nCurrentServerID > 0 && GlobalUserItem.isGameLogonReConnet) {
			// 	GlobalUserItem.intoGameTime = new Date();
			// 	// GameFrameEngine.getInstance().onLogonRoomByServerID(GlobalUserItem.nCurrentServerID);
			// 	return;
			// }
			// let testAssInfo = assetManager.assets;
			log("[tangligen] GlobalUserItem.isLockRoom", GlobalUserItem.isLockRoom())
			if (GlobalUserItem.isLockRoom()) {
				BaseFrame.getInstance().onCreateSocketNew(GlobalUserItem.gameServerAddr, GlobalUserItem.gameServerPort);
			}

		}
	}

	private onShow() {
		log("[PlazaLayer] onShow")
		this.reqFirstRechageInfo()
		// AudioPlay.getInstance().resumeMusic()
	}
	// 添加监听
	addEvent() {
		//事件监听
		ExternalFun.getEventCenter().on("UPDATE_NICKNAME", this.onUpdataNick, this); // 更新昵称	
		ExternalFun.getEventCenter().on("UPDATE_HEAD", this.onUpdataFace, this);// 更新头像
		ExternalFun.getEventCenter().on("UPDATE_GOLD", this.onUpdataGold, this);    // 刷新金币
		ExternalFun.getEventCenter().on("UPDATE_MAIL", this.onUpdataMail, this);    // 刷新邮件
		ExternalFun.getEventCenter().on("UPDATE_ACTIVITYS", this.onUpdateActivities, this);    // 刷新活动信息
		ExternalFun.getEventCenter().on("RELOAD_GOLD", this.onReloadGold, this);    // 重新获取金币信息

		ExternalFun.getEventCenter().on("MSG_UPDATE_WEATH", this.onUpdataAccount, this);
		ExternalFun.getEventCenter().on("GOOGLE_ADD_SUCCESS", this.onGoogleAddSuccess, this);
		ExternalFun.getEventCenter().on("MSG_UPDATE_HALLINFO", this.onGetHallInfo, this);
		ExternalFun.getEventCenter().on("MSG_USERREWARD_INFO", this.onRewardInfo, this);
		ExternalFun.getEventCenter().on("MSG_CLICKROUND_RESULT", this.redkdg, this);
		ExternalFun.getEventCenter().on("MSG_CIRCLENUM_RED_RESULT", this.redkdg, this);//次数
		ExternalFun.getEventCenter().on("MSG_DAILY_SIGN_STATE", this.onSignState, this);
		ExternalFun.getEventCenter().on("MSG_DAILY_SIGN_RESULT", this.onGetSign, this);//
		ExternalFun.getEventCenter().on("addCashLayer", this.addAddCashLayer, this);  // 商城
		ExternalFun.getEventCenter().on("addShopModify", this.addShopModify, this);  // 商城CPF信息

		ExternalFun.getEventCenter().on("Add_SetupLayer", this.addSetupLayer, this);
		ExternalFun.getEventCenter().on("Add_ShareLayer", this.addAddShare, this);

		ExternalFun.getEventCenter().on("openwithd", this.addWithoutLayer, this);
		ExternalFun.getEventCenter().on("openBonus", this.addCashbackLayer, this);

		ExternalFun.getEventCenter().on("MSG_NOTICE_FIRSTRECHARGE", this.onGetInfoLogic, this);
		ExternalFun.getEventCenter().on("NOTICE_RESULT", this.onNotice, this);
		ExternalFun.getEventCenter().on("MSG_GET_BUY_CONF", this.getBuyConf, this);
		ExternalFun.getEventCenter().on("OPEN_WEEK_CARD_LAYER", this.addWkLogic, this);//week和月卡的购买conf界面
		// ExternalFun.getEventCenter().on("MSG_WKVP_RESULT", this.onGetWkOpen, this);
		ExternalFun.getEventCenter().on("MSG_VPGAIN_RESULT", this.onGetWkGain, this);
		// ExternalFun.getEventCenter().on("MSG_SHARE_PDDINFO_RESULT", this.onFreeResult, this);

		ExternalFun.getEventCenter().on("MSG_SERVER", this.addServiceLayer, this);

		ExternalFun.getEventCenter().on("Show_addTurntable", this.addTurntable, this);

		// open act
		ExternalFun.getEventCenter().on("OPEN_BDPHONE_LAYER", this.addBdPhoneLayer, this);

		ExternalFun.getEventCenter().on("OPEN_WEB_ROOM_LAYER", this.addwbRoomLayer, this);

		ExternalFun.getEventCenter().on("OPEN_WEB_GAME", this.addStartWebGame, this);

		ExternalFun.getEventCenter().on("CLOSE_WEB_GAME", this.addCloseWebGame, this);

		ExternalFun.getEventCenter().on("REFRESH_ACT_CONFIG", this.reqGetActiviyInfo, this)

		// firstcharge
		ExternalFun.getEventCenter().on("OPEN_FIRST_CHARGE", this.addFirstCharge, this);
		//
		ExternalFun.getEventCenter().on("OPEN_BANKRUPTCY_ACTIVITY", this.addBankruptcyActivity, this);
		//
		ExternalFun.getEventCenter().on("OPEN_LIMITED_GIFT", this.addLimitedTimeGiftActivity, this);

		// shop record
		ExternalFun.getEventCenter().on("OPEN_SHOP_RECORD", this.addRecordLayer, this);

		ExternalFun.getEventCenter().on("MSG_GET_ACTVITY_CONFIG_UPDATE", this.updateActConfig, this)

		// event center
		// eventCenter_per
		ExternalFun.getEventCenter().on("OPEN_EVENT_CENTER", this.addEventCenterLayer, this);

		ExternalFun.getEventCenter().on("REFRESHGOLD_EMAIL", this.refreshGoldAndEmail, this);

		// sign in 7
		ExternalFun.getEventCenter().on("OPEN_SIGN_IN_7LAYER", this.addSignIn, this)

		// vip center
		ExternalFun.getEventCenter().on("OPEN_VIP_CENTER_LAYER", this.addVipCenterLayer, this)

		// room list
		ExternalFun.getEventCenter().on("OPEN_GAME_ROOMLIST_LAYER", this.addRoomListLayer, this)

		ExternalFun.getEventCenter().on("CLOSE_POP_SHOW_OTHER", this.showPopOneByOne, this)

		ExternalFun.getEventCenter().on("REQ_MY_VIP_INFO", this.reqMyVipInfo, this)

		ExternalFun.getEventCenter().on("REQ_SHOW_HALL_GOLD_ANI", this.onShowHallGoldAni, this)
		ExternalFun.getEventCenter().on("REFRESH_MY_VIP_FRAME", this.refreshVipFrameFromVipGift, this)
		if (!MultiPlatform.getInstance().isAndroidH5Platform()) {
			this.sceenTouchNode.on(Node.EventType.TOUCH_START, this.onScreenTouchNodeStart, this)
			this.sceenTouchNode.on(Node.EventType.TOUCH_END, this.onScreenTouchNodeEnd, this)
			this.sceenTouchNode.on(Node.EventType.TOUCH_CANCEL, this.onScreenTouchNodeCancel, this)
			this.sceenTouchNode.on(Node.EventType.TOUCH_MOVE, this.onScreenTouchNodeMove, this)
		}

		// this.sceenTouchNode.ena
	}
	onScreenTouchNodeStart(event) {
		event.preventSwallow = true
		log("[onScreenTouchNodeStart]")
		return true
	}
	onScreenTouchNodeEnd(event) {
		event.preventSwallow = true
		log("[onScreenTouchNodeEnd]")
		ExternalFun.reqFullScreen()
	}
	onScreenTouchNodeCancel(event) {
		event.preventSwallow = true
	}
	onScreenTouchNodeMove(event) {
		event.preventSwallow = true
	}

	onGetInfoLogic() {
		log("onGetInfoLogic");
		// if (LogonInfo.logonType != PublicDefine.Platform_VISITOR) {
		// 	if (GlobalUserItem.openaddcash && GlobalUserItem.openwithdrawal) {
		// 		if (data.cbBindMobile) {
		// 			var firstBlindBack = sys.localStorage.getItem("firstBlindBack");
		// 			if (!firstBlindBack) {
		// 				sys.localStorage.setItem("firstBlindBack", 1);
		// 			}
		// 		}
		// 	}
		// 	// if(!GlobalUserItem.bGGcheck)
		// 	// this.RoomTopSp.initBlindBtn();
		// }
	}

	onNotice(data: DBO_SysMessageResult) {
		// var pre = instantiate(this.NoticeNode);
		// var presp = pre.getComponent(Announcement);
		// this.node.addChild(pre);
		// presp.setSystemTxt(data.szSysContent);
		// ExternalFun.openLayerAction2(pre, null);
	}

	openPopLayer(str) {

		// var pre = instantiate(this.NoticeNode);
		// var presp = pre.getComponent(Announcement);
		// this.node.insertChild(pre, 101);
		// presp.setSystemTxt(str);
		// ExternalFun.openLayerAction2(pre, null);
	}


	onGetAddVipLayer() {
		this.addWkLogic();
	}

	onGetWkGain() {
		log("fhwejk");
		this.RoomTopSp.updateWeekRed();

	}
	// onFreeResult(data: DBO_PDDPageInfo) {
	// 	log("fasfda1111");
	// 	// var isOpen = data.WillGetScore >0?true:false;
	// 	this.RoomTopSp.initPDDBtn();
	// }

	getBuyConf() {
		if (GlobalUserItem.configtype == PublicDefine.configtype_doubleAdd) {
			// this.getDoulbeConf(true);
		} else if (GlobalUserItem.configtype == PublicDefine.configtype_vip7days) {
			// this.getVipyDaysState(true);
			// this.getVipLevel(true);
		}
		GlobalUserItem.configtype = null;
		GlobalUserItem.ConfigID = null;

	}

	//////////////////////////////////////
	onEnable() {
		screen.on("window-resize", this.pResize, this)
		screen.on("orientation-change", this.pResize, this)
		screen.on("fullscreen-change", this.pResize, this)

	}

	onDisable() {
		ExternalFun.getEventCenter().targetOff(this);
		if (this.m_scrollTime) {
			clearInterval(this.m_scrollTime);
			this.m_scrollTime = null;
		}

		screen.off("window-resize", this.pResize, this)
		screen.off("orientation-change", this.pResize, this)
		screen.off("fullscreen-change", this.pResize, this)
	}
	// width height

	pResize(wth, hth) {
		// log("[PlazaLayer] pResize width", wth)
		// log("[PlazaLayer] pResize height", hth)
		// game or lobby deal need

		ExternalFun.getInstance().ScreenResize()
	}
	private m_scrollTime = null;
	GGCheckInitLogic() {

		if (!GlobalUserItem.bGGcheck) {

			if (GlobalUserItem.bWithout100) {
				ExternalFun.getEventCenter().emit("openwithd");
			}
		}
		GlobalUserItem.bWithout100 = false;
		// 请求消息
		this.requestAction();
		if (!GlobalUserItem.bGGcheck) {
			this.requestScrollMsg();

			this.m_scrollTime = setInterval(() => {
				if (this) {
					this.requestScrollMsg();
				} else {
					if (this.m_scrollTime) {
						clearInterval(this.m_scrollTime)
						this.m_scrollTime = null;
					}
				}

			}, 480 * 1000)
		}

		// 请求公告和邮件信息
		this.onUpdataMail();
	}
	// get vip info
	reqMyVipInfo() {
		HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/userinfo", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
			log("[reqMyVipInfo] info", info)
			if (!err && info) {
				if (info.code == 200) {
					if (!this || !this["RoomTopSp"]) {
						log("[reqMyVipInfo] node not found")
						return
					}
					if (!ExternalFun.checkNodeInMem(this.RoomTopSp.node)) {
						return
					}
					HallHttpDataMgr.getInstance().hallvipInfo = info.data;
					let str = `head_frame_${info.data.currentVipLevel}`
					log("[tangigen] reqMyVipInfo", str)
					this.RoomTopSp.headFramePic.spriteFrame = ExternalFun.getAtlasSpriteFrame(GlobalLanText.getLoadDir() + "/headframe/headvipframe1", str, assetManager.getBundle('Hall'));
					// this.RoomTopSp.headFramePic.spriteFrame = this.vipSpritePicArr.getSpriteFrame(str)
					log("[tangligen] this.RoomTopSp.headFramePic.spriteFrame", this.RoomTopSp.headFramePic.spriteFrame)
				}
			} else {
				log("[reqMyVipInfo] http error")
			}
		})
	}

	refreshVipFrameFromVipGift() {                    
		log("进入[refreshVipFrameFromVipGift]")
					if (!this || !this["RoomTopSp"]) {
						log("[refreshVipFrameFromVipGift] node not found")
						return
					}
					if (!ExternalFun.checkNodeInMem(this.RoomTopSp.node)) {
						log("进入[refreshVipFrameFromVipGift] no checkNodeInMem")
						return
					}
					let str = `head_frame_${GlobalUserItem.m_newVipLevel}`
					log("=======GlobalUserItem.m_newVipLevel",GlobalUserItem.m_newVipLevel)
					//let str = `head_frame_8`
					this.RoomTopSp.headFramePic.spriteFrame = ExternalFun.getAtlasSpriteFrame(GlobalLanText.getLoadDir() + "/headframe/headvipframe1", str, assetManager.getBundle('Hall'));
	}
	reqFirstRechageInfo(fcb = null) {
		let param = "userId=" + GlobalUserItem.dwUserID
		HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/userinfo", param, (err, info) => {
			if (!err && info) {
				if (info["code"] == 200) {
					let iData = info["data"]
					GlobalUserItem.m_newVipLevel=iData.currentVipLevel
					if (!ExternalFun.checkNodeInMem(this.node)) {
						return
					}
					this.RoomTopSp.freshSale_btn.active = iData.vIP4Activity == 1
					GlobalUserItem.m_HaveFirstCharge = iData.vIP4Activity == 1
					if (fcb) {
						fcb()
					}
				}
			}
		})
	}
	// 获取活动配置信息
	reqGetActiviyInfo(cb = null) {
		let url = PublicDefine.MAIN_URL_HEAD + "/active/activeList/config"
		let isInTheHall = true
		let params = "isInTheHall=" + isInTheHall + "&userId=" + GlobalUserItem.dwUserID;
		//HttpMgr.getInstance().sendRequest_fastGet(url, params, (err, pInfo) => {
		//HttpMgr.getInstance().sendRequest_fastGet(url, `userId=${GlobalUserItem.dwUserID}`, (err, info) => {
		HttpMgr.getInstance().sendRequest_fastGet(url, params, (err, info) => {
			if (!err) {
				log("[reqGetActiviyInfo]", info)
				if (info && info['code'] == 200) {
					let mData = info["data"]
					if (mData) {
						// todo
						GlobalUserItem.m_gActivityConfig = mData;
						let bdPhoneData = GlobalUserItem.getActInfoByName("bindPhone")
						if (bdPhoneData) {
							GlobalUserItem.isBdPhone = bdPhoneData["data"];
						}
						let firstRechargeKit = GlobalUserItem.getActInfoByName("firstRecharge")
						if (firstRechargeKit) {
							GlobalUserItem.isFirstRecharge = firstRechargeKit["data"].isSwitch;
						}
						let lktb = GlobalUserItem.getActInfoByName1("turntable")
						if (lktb) {
							GlobalUserItem.isShowLuckTun = lktb["data"].isSwitch;
						}
						let bankruptGiftKit = GlobalUserItem.getActInfoByName("BankruptcyGiftKit")
						if (bankruptGiftKit) {
							GlobalUserItem.m_BankruptcyActData = bankruptGiftKit["data"]
							GlobalUserItem.isBankruptcy = bankruptGiftKit["data"].Switch;
							GlobalUserItem.isBankruptcyPop = bankruptGiftKit["data"].isPopUp;
							if (GlobalUserItem.isBankruptcy) { //破产弹框特别处理
								if (GlobalUserItem.isBankruptcyPop) {
									if (this.node.getChildByName("BankruptcyActivity")) {
										let tempNode = this.node.getChildByName("BankruptcyActivity")
										this.node.removeChild(tempNode)
									}
									ExternalFun.getEventCenter().emit("OPEN_BANKRUPTCY_ACTIVITY")
								} else {
									if (this.node.getChildByName("BankruptcyActivity")) {
										let tempNode = this.node.getChildByName("BankruptcyActivity")
										tempNode.getComponent(BankruptcyActLayer).showCountTime(GlobalUserItem.m_BankruptcyActData.lessTime, true)
									}
								}
							} else {
								if (this.node.getChildByName("BankruptcyActivity")) {
									let tempNode = this.node.getChildByName("BankruptcyActivity")
									this.node.removeChild(tempNode)
								}
							}
						}
						let limited = GlobalUserItem.getActInfoByName("LimitedTimeActivity")
						if (limited) {
							GlobalUserItem.m_LimitedGifgActData = limited["data"]
							GlobalUserItem.isLimitedTimeGift = limited["data"].switch;
						}
						ExternalFun.getEventCenter().emit("MSG_GET_ACTVITY_CONFIG_UPDATE")
						if (cb) {
							cb()
						}
					}
				} else {
					log("[reqGetActiviyInfo error]", info['code'])
				}
			}
		})
	}
	private m_tmpActList = [];
	// req show hall pop
	reqShowHallPop() {
		if (GlobalUserItem.isFirstLogon() && GlobalUserItem.lUserScore != 0) {
			log("[reqShowHallPop] first logon")
			return
		}

		// if (GlobalUserItem.activityAlertData.length > 0) { //弹框数据可能每次都变 需要实时拉取
		// 	log("[reqShowHallPop] arealdy have data", GlobalUserItem.activityAlertData)
		// 	this.m_tmpActList = GlobalUserItem.activityAlertData.slice();
		// 	// this.showPopInHall()
		// 	this.showPopOneByOne()
		// 	return
		// }

		HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/popup/get", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
			if (!err && info) {
				if (info.code == 200) {
					log("[reqShowHallPop] data", info.data)
					GlobalUserItem.activityAlertData = info.data
					this.m_tmpActList = GlobalUserItem.activityAlertData.slice();
					// this.showPopInHall()

					if (!GlobalUserItem.m_HaveFirstCharge) {
						GlobalUserItem.activityAlertData.shift()
						this.m_tmpActList = GlobalUserItem.activityAlertData.slice();
					}
					let addInfo = {
						frequency: 2,
						isOpen: null,
						label: "WithDrawMoney",
						type: 1
					}
					this.m_tmpActList.unshift(addInfo)
					GlobalUserItem.activityAlertData = this.m_tmpActList;
					this.showPopOneByOne()
				} else {
					log("[reqShowHallPop] code", info.code)
				}
			} else {
				log("[reqShowHallPop] not found data")
			}
		})
	}

	showPopOneByOne() {
		if (!ExternalFun.checkNodeInMem(this.node)) {
			return
		}
		// return
		if (this.m_tmpActList.length <= 0) {
			log("[showPopOneByOne] not found act info")
			return
		}
		let dInfo = this.m_tmpActList.pop()
		var actLable = dInfo.label;
		switch (dInfo.frequency) {
			case 1:
				// 一天一次
				let dt = new Date()
				let currDay = dt.getDate()

				var saveStr = "showPopInHall" + GlobalUserItem.dwGameID + actLable
				let ldInfo = sys.localStorage.getItem(saveStr)
				// last day
				let lastDay = 0;
				if (ldInfo) {
					lastDay = Number(ldInfo);
				}
				log("[showPopInHall]ldInfo", ldInfo)
				if (lastDay != currDay) {
					// save info
					sys.localStorage.setItem(saveStr, currDay)
					this.showPopInHall1(actLable)
					// show pop
				}
				else {
					this.showPopOneByOne()
				}
				break;
			case 2:
				// 每次登陆都 pop
				if (GlobalUserItem.showPopLogonLb.length > 0) {
					let inArr = false
					for (let ix = 0; ix < GlobalUserItem.showPopLogonLb.length; ix++) {
						if (GlobalUserItem.showPopLogonLb[ix] == actLable) {
							inArr = true;
							break
						}
					}
					if (!inArr) {
						this.showPopInHall1(actLable)
					}
					else {
						this.showPopOneByOne()
					}
				} else {
					// empty pop
					this.showPopInHall1(actLable)
				}
				GlobalUserItem.showPopLogonLb.push(actLable)
				break
			case 3:
				if (GlobalUserItem.showPopLogonLb.length > 0) {
					let inArr = false
					for (let ix = 0; ix < GlobalUserItem.showPopLogonLb.length; ix++) {
						if (GlobalUserItem.showPopLogonLb[ix] == actLable) {
							inArr = true;
							break
						}
					}
					if (inArr) {
						this.showPopInHall1(actLable)
					} else {
						this.showPopInHall1(actLable)
						GlobalUserItem.showPopLogonLb.push(actLable)
					}
				} else {
					// empty pop
					GlobalUserItem.showPopLogonLb.push(actLable)
					this.showPopInHall1(actLable)
				}
				break
			default:
				break;
		}
	}
	showPopInHall() {
		for (let index = 0; index < GlobalUserItem.activityAlertData.length; index++) {
			let dInfo = GlobalUserItem.activityAlertData[index];
			var actLable = dInfo.label;
			log("[showPopInHall] label", actLable)
			switch (dInfo.frequency) {
				case 1:
					// 一天一次
					let dt = new Date()
					let currDay = dt.getDate()

					var saveStr = "showPopInHall" + GlobalUserItem.dwGameID + actLable
					let ldInfo = sys.localStorage.getItem(saveStr)
					// last day
					let lastDay = 0;
					if (ldInfo) {
						lastDay = Number(ldInfo);
					}
					log("[showPopInHall]ldInfo", ldInfo)
					if (lastDay != currDay) {
						// save info
						sys.localStorage.setItem(saveStr, currDay)
						this.showPopInHall1(actLable)
						// show pop
					}
					break;
				case 2:
					// 每次登陆都 pop
					if (GlobalUserItem.showPopLogonLb.length > 0) {
						let inArr = false
						for (let ix = 0; ix < GlobalUserItem.showPopLogonLb.length; ix++) {
							if (GlobalUserItem.showPopLogonLb[ix] == actLable) {
								inArr = true;
								break
							}
						}
						if (!inArr) {
							this.showPopInHall1(actLable)
						} else {
							// notice it
							continue;
						}
					} else {
						// empty pop
						this.showPopInHall1(actLable)
					}
					GlobalUserItem.showPopLogonLb.push(actLable)
					break
				default:
					break;
			}
		}
	}

	showPopInHall1(label) {
		switch (label) {
			case "turtable":
				// 抽奖
				this.addTurntable()
				break;
			case "checkIn":
				// 签到
				this.addSignIn()
				break
			case "Week":
				// 周卡
				this.addWkLogic()
				break
			case "first":
				// 首充
				this.addFirstCharge()
				break
			case "activeList":
				// 活动中心
				this.addEventCenterLayer()
				break
			case "vip":
				this.addVipCenterLayer();
				break
			case "invite":
				this.addAddShareTips()
				break
			case "LimitedTimeActivity":
				this.addLimitedTimeGiftActivity()
				break
			case "WithDrawMoney":
				this.addWithoutLayer()
				break
			default:
				break;
		}
	}
	getEventPageExistence(label) {
		switch (label) {
			case "turtable":
				// 抽奖
				if (this.node.getChildByName("Turntable")) {
					//	this.node.removeChild(this.node.getChildByName("Turntable"))
					return true
				} else {
					return false
				}
				break;
			case "checkIn":
				// 签到
				if (this.node.getChildByName("SignIn")) {
					//	this.node.removeChild(this.node.getChildByName("SignIn"))
					return true
				} else {
					return false
				}
				break
			case "Week":
				// 周卡
				if (this.node.getChildByName("WeeklyCard")) {
					//	this.node.removeChild(this.node.getChildByName("WeeklyCard"))
					return true
				} else {
					return false
				}
				break
			case "first":
				// 首充
				if (this.node.getChildByName("FirstCharge")) {
					//	this.node.removeChild(this.node.getChildByName("FirstCharge"))
					return true
				} else {
					return false
				}
				break
			case "activeList":
				// 活动中心
				if (this.node.getChildByName("EventCenter")) {
					//	this.node.removeChild(this.node.getChildByName("EventCenter"))
					return true
				} else {
					return false
				}
				break
			case "vip":
				//vip 
				if (this.node.getChildByName("VipCenter")) {
					//	this.node.removeChild(this.node.getChildByName("VipCenter"))
					return true
				} else {
					return false
				}
				break
			case "invite":
				//邀请
				if (this.node.getChildByName("invite")) {
					//	this.node.removeChild(this.node.getChildByName("invite"))
					return true
				} else {
					return false
				}
				break
			case "LimitedTimeActivity":
				//限时活动 
				if (this.node.getChildByName("LimitedTimeActivity")) {
					//	this.node.removeChild(this.node.getChildByName("LimitedTimeActivity"))
					return true
				} else {
					return false
				}
				break
			default:
				break;
		}
	}
	// http req pmd
	requestScrollMsg() {
		// 暂时不用
		let url = PublicDefine.MAIN_URL_HEAD + PublicDefine.getPMDScroll
		HttpMgr.getInstance().sendRequest_fastGet(url, "", (err, info) => {
			if (!err) {
				let data = info["data"]
				if (data["valid"] != null && data["valid"]) {
					let msgData = data["notices"].split("^")
					ExternalFun.getEventCenter().emit("MSG_PMD_RESULTNEW", msgData);
				}
			}
		})
	}
	// 
	requestAction() {
		// 已废弃
		return
		// if (GlobalUserItem.bGGcheck) return;
		// let self = this;
		// let url = PublicDefine.MAIN_URL_HEAD + "/flag/userLabel";
		// let params = "userId=" + GlobalUserItem.dwUserID;
		// HttpMgr.getInstance().sendRequest_fastGet(url, params, (err, pInfo) => {
		// 	if (!err && pInfo) {
		// 		log("[requestAction] pInfo", pInfo)
		// 		let pData = pInfo.data;
		// 		if (typeof pData == "object") {
		// 			let actionFlag = pData.actionFlag;
		// 			let information = actionFlag & 0x00000001;
		// 			GlobalUserItem.bBindInfomation = information > 0
		// 			let rechargeinfo = actionFlag & 0x00000002
		// 			GlobalUserItem.bFirstRecharge = rechargeinfo > 0

		// 			// 获取首充礼包状态
		// 			GlobalUserItem.firstChargeGiftState = pData.firstChargeGiftState;
		// 			GlobalUserItem.bSignInFlag = pData.signInFlag;   //是否签到活动结束， false为签到结束

		// 			// 刷新签到按钮显示
		// 			// ExternalFun.getEventCenter().emit("REFLASH_SIGNIN");

		// 			if  (GlobalUserItem.bFirstEnterHall)
		// 			{
		// 				GlobalUserItem.bFirstEnterHall = false;
		// 				// 周卡每日可领取奖金
		// 				let gifts = pData.gifts;
		// 				if (Number(gifts.weekCardScore) != 0 || Number(gifts.shareScore) != 0) {
		// 					// 显示周卡每日签到
		// 					gifts.giftType = null;
		// 					self.showDailyBonus(gifts);
		// 				} else if ( GlobalUserItem.gameLogonTimes != 1 || Number(GlobalUserItem.lUserScore) != PublicDefine.firstreward) {
		// 					// 显示分享提示
		// 					GlobalUserItem.gameLogonTimes = 1;
		// 					self.addAddShareTips()
		// 				} else {
		// 					// 拼多多分享里 是否勾选了 不再提醒
		// 					// this.scheduleOnce(function(){
		// 					// 	let referGoCheck = sys.localStorage.getItem("referGoCheck")
		// 					// 	if  (referGoCheck == null || referGoCheck == "")
		// 					// 	{
		// 					// 		// 显示拼多多分享
		// 					// 		self.addInvitePdd()
		// 					// 	} 
		// 					// }, 1);
		// 				}
		// 			}
		// 		}

		// 	}
		// })
	}

	// 刷新邮件
	onUpdataMail() {
		if (GlobalUserItem.bGGcheck) return;

		let self = this;
		let callBack = function (isSucc, systemNotice) {
			if (isSucc == true) {
				HallHttpDataMgr.getInstance().systemNoticeData = systemNotice;
				log("[onUpdataMail] systemNotice", systemNotice)
				// 公告
				if (systemNotice != null && systemNotice.noticelist != null || systemNotice.noticelist.length > 0) {
					for (let i = 0; i < systemNotice.noticelist.length; i++) {
						if (systemNotice.noticelist[i].pop == 1) {
							//大厅弹出公告
							self.openPopLayer(systemNotice.noticelist[i].content)
						}
					}
				}
				// 刷新提醒红点
				ExternalFun.getEventCenter().emit("REFLASH_MAIL_TIP");
			}
		}
		// 请求公告和邮件信息
		HttpMgr.getInstance().requestNotice(callBack)
	}

	// 更新活动信息
	onUpdateActivities() {
		// 刷新动作
		this.refreshTopUpAction()
		// 请求储蓄罐信息
		this.queryUserBonus()
	}

	onReloadGold() {
		// this.reqGetActiviyInfo();
		this.queryUserScoreInfo();
		this.refreshTopUpAction()
		// 请求储蓄罐信息
		this.queryUserBonus()
	}

	// 刷新动作 todo?
	refreshTopUpAction() {
		let self = this;
		ExternalFun.getEventCenter().emit("REFRESH_MY_VIP_FRAME")
		let url = PublicDefine.MAIN_URL_HEAD + "/flag/userLabel";
		let params = "userId=" + GlobalUserItem.dwUserID;
		// SceneManager.getInstance().showWaitLayer(10);
		HttpMgr.getInstance().sendRequest_fastGet(url, params, (err, pInfo) => {
			// SceneManager.getInstance().hideWaitLayer();
			if (!err || pInfo || pInfo.data) {
				let pData = pInfo.data;
				if (typeof pData == "object") {
					let actionFlag = pData.actionFlag;
					let rechargeinfo = actionFlag & 0x00000002;
					GlobalUserItem.bFirstRecharge = rechargeinfo > 0;
					log("充值后 刷新金币改变首冲状态")
					// 获取首充礼包状态
					GlobalUserItem.firstChargeGiftState = pData.firstChargeGiftState;
					GlobalUserItem.bSignInFlag = pData.signInFlag;   //是否签到活动结束， false为签到结束

					// 刷新签到按钮显示
					// ExternalFun.getEventCenter().emit("REFLASH_SIGNIN");

					// 关闭首充界面
					// let pFirstRecharge = self.node.getChildByName("FirstReCharge")
					// if (pFirstRecharge && GlobalUserItem.bFirstRecharge) {
					// 	pFirstRecharge.removeFromParent(true)
					// }

					// 更新周卡
					if (ExternalFun.checkNodeInMem(self.node)) {
						let pWeekly = self.node.getChildByName("WeeklyCard");
						if (pWeekly && pData.weekCardState) {
							if (pWeekly.getComponent(WkdaysVpLa).requestWeedlyData) {
								pWeekly.getComponent(WkdaysVpLa).requestWeedlyData();
							}
						}
					}


					// 转盘
					// let pTurntable = self.node.getChildByName("Turntable")
					// if (pTurntable) {
					// 	pTurntable.removeFromParent()
					// 	this.addTurntable();
					// }
				}
			}
		})
	}

	// 请求是否显示体现引导
	// 结果 如果是true弹窗，还有一个字段叫frequency   
	// {'id': 1, 'name': '一天一次'},
	// {'id': 2, 'name': '每次打开app'},
	// {'id': 3, 'name': '每次返回大厅'}  
	queryUserWithdrawalGuidance() {
		// GlobalUserItem.bWithdrawalGuidanceSuccess = true
		// var layer = instantiate(this.withdrawalGuidanceLayerPre);
		// this.node.insertChild(layer, 10);
		// layer.setPosition(v3(0));
		// return 

		// if (GlobalUserItem.bGGcheck) return;
		// SceneManager.getInstance().showWaitLayer(10)
		// HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/popup/withdraw", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
		// 	log("[queryUserWithdrawalGuidance] info", info)
		// 	SceneManager.getInstance().hideWaitLayer()
		// 	if (!err && info) {
		// 		if (info.code == 200) {
		// 			if (info.data.isOpen) {
		// 				let bTanKuang = false
		// 				if (info.data.frequency == 2 && GlobalUserItem.bWithdrawalGuidanceSuccess == false) {
		// 					bTanKuang = true
		// 				} else if (info.data.frequency == 3) {
		// 					bTanKuang = true
		// 				}
		// 				if (bTanKuang) {
		// 					GlobalUserItem.bWithdrawalGuidanceSuccess = true
		// 					var layer = instantiate(this.withdrawalGuidanceLayerPre);
		// 					this.node.insertChild(layer, 10);
		// 					layer.setPosition(v3(0));
		// 				}
		// 			} else {
		// 				log("不需要 弹框引导")
		// 			}
		// 		}
		// 	} else {
		// 		log("[queryUserWithdrawalGuidance] http error")
		// 	}
		// })
	}

	reqShowGamePop() {
		// test
		// let bLayer = instantiate(this.BackFromGameActPre)
		// bLayer.position = v3(0, 0, 0)
		// bLayer.getComponent(BackFromGameAct).setBFGType(0)
		// this.node.insertChild(bLayer, 100)
		// return
		// SceneManager.getInstance().showWaitLayer(10);
		HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/userinfo", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
			// SceneManager.getInstance().hideWaitLayer()
			log("[showVipNewLayer] info", info)
			if (!err && info) {
				if (info.code == 200) {
					let orderCnt = info.data.successOrderCount
					if (!ExternalFun.checkNodeInMem(this.node)) {
						return
					}
					let gType = 1;
					if (orderCnt <= 0) {
						// 未充值玩家
						if (GlobalUserItem.lUserScore >= 100) {
							gType = 1
						} else {
							gType = 0
						}
					} else {
						// 充值玩家
						gType = 2
					}
					// not show
					if (gType <= 0) {
						return
					}
					let bLayer = instantiate(this.BackFromGameActPre)
					bLayer.position = v3(0, 0, 0)
					bLayer.getComponent(BackFromGameAct).setBFGType(gType)
					this.node.insertChild(bLayer, 100)
				} else {
					ExternalFun.getToastLayer().showToast(1.5, info.msg)
				}
			} else {
				log("[getVipLevelInfo] http error")
			}
		})
	}
	// 请求储蓄罐信息
	queryUserBonus() {
		// if (GlobalUserItem.bGGcheck) return;

		// let url = PublicDefine.MAIN_URL_HEAD + "/bonus/info";
		// let params = "dynamicPassword=" + GlobalUserItem.szDynamicPass + "&userId=" + GlobalUserItem.dwUserID;
		// HttpMgr.getInstance().sendRequest_fastGet(url, params, (err, pInfo) => {
		// 	if (!err && pInfo) {
		// 		if (pInfo.code == 200) {
		// 			let data = pInfo.data;
		// 			// ExternalFun.getEventCenter().emit("REFLASH_BONUS", data.bonus, data.cash);
		// 			if (ExternalFun.checkNodeInMem(this.RoomTopSp.node)) {
		// 				let rNode = this.RoomTopSp.but_cashback.node.getChildByName("red")
		// 				if (rNode) {
		// 					rNode.active = (data.cash != 0 || data.bonus != 0);
		// 				}
		// 			}
		// 		} else {
		// 			ExternalFun.getToastLayer().showToast(2, pInfo.msg);
		// 			return
		// 		}
		// 	}
		// })
	}

	// 显示周卡每日奖金
	showDailyBonus(data: any) {
		// 存储信息
		HallHttpDataMgr.getInstance().weekDayCollectInfo = data;
		// 显示界面
		PersistRootMgr.getInstance().addCoinGain();
	}

	//更新昵称
	onUpdataNick(event) {
		this.RoomTopSp.onUpdataNick(event);
	}
	// 更新头像
	onUpdataFace(event) {
		this.RoomTopSp.onUpdataFace(event);
	}
	// 更新金币
	onUpdataGold() {
		if (ExternalFun.checkNodeInMem(this.RoomTop)) {
			this.RoomTopSp.onUpdataGold();
		}
	}

	onUpdataAccount() {
		//
		if (this.RoomTopSp) {
			this.RoomTopSp.onUpdataAccount();
		}

	}
	//充值成功拉一下周卡信息
	onGoogleAddSuccess(data) {
		// this.onGetHallInfo();
	}

	onGetHallInfo() {
		log("fakdk:");
		// HallFrame.getInstance().sendDaycard();
		// HallFrame.getInstance().sendShopConf();
		// HallFrame.getInstance().sendUserInfo();

	}
	onRewardInfo(data) {
		log("sdfawe");
		this.RoomTopSp.onRewardInfo(data);
		this.RoomTopSp.initWkInfo();
	}
	redkdg(data) {
		this.RoomTopSp.redkdg(data);
	}
	onGetSign() {
		this.RoomTopSp.onSignState();
	}
	onSignState() {
		this.RoomTopSp.onSignState();
	}

	onNewMail(mData) {
		this.RoomTopSp.refreshMaillTips();
	}

	//收取消息
	// onGetPlazaNotice(pData) {
	// 	if (!pData) {
	// 		return;
	// 	}
	// 	if (0 == pData.type) {
	// 		this.tabNotice.push(pData.info);
	// 	}
	// 	//展示跑马灯
	// 	if (1 == this.tabNotice.length) //只有一条，意味着是刚插入
	// 	{
	// 		this.onShowPlazaNotice();
	// 	}

	// }

	//展示喇叭
	// onShowPlazaNotice() {
	// 	//获取content
	// 	var content = this.noticeContent.node;
	// 	content.removeAllChildren();

	// 	if (0 == this.tabNotice.length) {
	// 		return;
	// 	}

	// 	//创建跑马灯文字
	// 	var node = new Node("Label");
	// 	content.insertChild(node);
	// 	node.anchorX = 0;
	// 	node.anchorY = 0.5;
	// 	node.setPosition(v3(660, 0));

	// 	var label = node.addComponent(RichText);
	// 	label.fontSize = 24;
	// 	label.lineHeight = 28

	// 	//获取当前播放index
	// 	if (this.noticeIndex >= this.tabNotice.length) {
	// 		this.noticeIndex = 0
	// 	}
	// 	var info = this.tabNotice[this.noticeIndex];
	// 	label.string = '<color=#FFE177>' + info.szNickName + '说：  ' + '</c><color=#BFEBCE>' + info.szTrumpetContent + ' </color>'//info.szNickName + ":" + info.szTrumpetContent;

	// 	//如果只剩一次，移除当前公告(移除之后索引不用加1)
	// 	if (1 == info.nShowCount) {
	// 		this.tabNotice.splice(this.noticeIndex, 1);
	// 	}
	// 	else {
	// 		//刷新index
	// 		info.nShowCount -= 1;
	// 		this.noticeIndex += 1;
	// 	}
	// 	var length = ExternalFun.getLaberLenth(label.string, label.fontSize);
	// 	var time = length / 50;
	// 	var self = this;
	// 	node.runAction(sequence(moveTo(time, v3(-30 - length, 0)), delayTime(1.0), callFunc(function () {
	// 		self.onShowPlazaNotice();
	// 	})));
	// }

	//按钮点击-林
	public onClickBack(event) {
		log("onClickBack");
		if (event.target == this.RoomTopSp.btZZ.node) {
			// Withdraw 提现按钮的实现
			AudioPlay.getInstance().playWindowSound(2);
			this.addWithoutLayer();
		}
		else if (event.target == this.RoomTopSp.btn_Service.node) {
			//Service 客服按钮的实现
			AudioPlay.getInstance().playWindowSound(2);
			this.addServiceLayer()


			return
		} else if (event.target == this.RoomTopSp.btn_Sharing.node) {
			// share & earn 邀请按钮的实现
			// test
			// screen.exitFullScreen()
			// test
			// ExternalFun.designFit()
			// GlobalUserItem.TDOnEvent("Invite_click");
			AudioPlay.getInstance().playWindowSound(2);
			// 显示分享提示界面
			this.addAddShareTips();

		} else if (event.target == this.RoomTopSp.btn_Setup.node) {
			GlobalUserItem.TDOnEvent("set_click", "scene", ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
			AudioPlay.getInstance().playWindowSound(2);
			this.addSetupLayer();

		} else if (event.target == this.RoomTopSp.btn_addcash.node) {
			// 刷新金币按钮
			AudioPlay.getInstance().playWindowSound(2);
			this.reloadGold();
			// 充值
			// this.addAddCashLayer()
		}
		else if (event.target == this.RoomTopSp.btn_Recharge.node) {
			AudioPlay.getInstance().playWindowSound(2);
			this.addAddCashLayer();
			// test
			// GlobalUserItem.isFromShopRecharge = true
			// this.showGoldAni(0);

		}

		else if ((event.target == this.RoomTopSp.btn_userCenter.node)) {
			// 用户信息
			AudioPlay.getInstance().playWindowSound(2);
			// 显示个人信息界面
			this.addUserInfoLayer();
		}
		// else if(event.target == this.RoomTopSp.but_doubleAdd.node){
		// 	AudioPlay.getInstance().playWindowSound(2);
		// 	this.addDoubleAddLayer();
		// }
		else if (event.target == this.RoomTopSp.but_cashback.node) {
			log("储蓄罐")
			AudioPlay.getInstance().playWindowSound(2);
			this.addCashbackLayer();
		}
		else if ((event.target == this.RoomTopSp.btn_Mail_Newst.node)) {
			// E-mail 邮件 按钮的实现
			// GlobalUserItem.TDOnEvent("mail_click");
			this._mailLayer.active = true;
			// 展示弹出效果
			var nodeAction = this._mailLayer.getChildByName("nact");
			ExternalFun.openLayerAction(nodeAction, null);
			// 
			this._mailLayer.getComponent(MailCaLayer).initMailView();
		}
		else if (event.target == this.RoomTopSp.bcircleZ.node) {
			log("点击转盘");
			AudioPlay.getInstance().playWindowSound(2);
			this.addTurntable();
		} else if (event.target == this.RoomTopSp.badWkVp.node) {
			// week vip 周卡按钮实现
			AudioPlay.getInstance().playWindowSound(2);
			this.addWkLogic();
		}
		else if (event.target == this.RoomTopSp.bSignIn.node) {
			//  签到按钮实现
			AudioPlay.getInstance().playWindowSound(2);
			this.addSignIn();
		}
		else if (event.target == this.RoomTopSp.bivtpdd.node) {
			// free cash 拼多多分享 按钮实现
			AudioPlay.getInstance().playWindowSound(2);
			this.addInvitePdd();
		} else if (event.target == this.RoomTopSp.eventCenter_btn) {
			// activity center
			AudioPlay.getInstance().playWindowSound(2);
			this.addEventCenterLayer()
		} else if (event.target == this.RoomTopSp.freshSale_btn) {
			AudioPlay.getInstance().playWindowSound(2);
			this.freshSeleCallBack()
		} else if (event.target == this.RoomTopSp.bvip_btn.node) {
			AudioPlay.getInstance().playWindowSound(2);
			this.addVipCenterLayer()
		}
		// else if(event.target == this.RoomTopSp.bvptp.node || event.target == this.RoomTopSp.bvpdn.node || event.target == this.RoomTopSp.bbigvp.node){
		// 	AudioPlay.getInstance().playWindowSound(2);
		// 	this.addVPLevel();
		// }
		// else if(event.target == this.RoomTopSp.btn_agt.node){
		// 	this.addAgLayer();
		// }
	}

	addSetupLayer() {
		// var layer = instantiate(this.stupLa);
		// this.node.insertChild(layer, 10);
		// layer.setPosition(v3(0, 0));
	}

	addAddShareTips() {
		if (GlobalUserItem.bGGcheck) return

		// let headUrl = PublicDefine.MAIN_URL_HEAD + "/agent/bonus/show"
		// let params = "userID=" + GlobalUserItem.dwUserID + "&dynamicPassword=" + GlobalUserItem.szDynamicPass + "&machineId=" + MultiPlatform.getInstance().getAndroidID();
		// SceneManager.getInstance().showWaitLayer(10);
		// HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo) => {
		// 	SceneManager.getInstance().hideWaitLayer();
		// 	if (!err) {
		// 		log("[addAddShareTips] sharetips data", pInfo)
		// 		if (pInfo && pInfo.data) {
		// 			// 存储邀请信息
		// 			HallHttpDataMgr.getInstance().inviteInfo = pInfo.data;

		// 			var layer = instantiate(this.shareTipsPre);
		// 			layer.name = "invite";
		// 			this.node.insertChild(layer, 10);
		// 			layer.setPosition(v3(0));
		// 			// 显示邀请界面
		// 		} else {
		// 			ExternalFun.getToastLayer().showToast(2, pInfo.msg)
		// 		}

		// 	}
		// });
	}

	addAddShare() {
		// need check HallHttpDataMgr.getInstance().inviteInfo this
		// var layer = instantiate(this.cmsharPre);
		// layer.name = "AddAddShare";
		// this.node.insertChild(layer, 10);
		// layer.setPosition(v3(0, 0));
	}

	// week vip 周卡按钮实现
	addWkLogic() {
		var layer = instantiate(this.daywkconfvpPre);
		layer.name = "WeeklyCard";
		this.node.insertChild(layer, 100);
		layer.setPosition(v3(0, 0));
	}


	// 签到按钮的实现
	addSignIn() {
		if (GlobalUserItem.bGGcheck) return;

		// var layer = instantiate(this.signInLayer);
		// layer.name = "SignIn";
		// this.node.insertChild(layer, 100);
		// layer.setPosition(v3(0, 0));

		var layer = instantiate(this.signInOrdinaryLayer);
		layer.name = "SignIn";
		this.node.insertChild(layer, 100);
		layer.setPosition(v3(0, 0));

	}

	// free cash 拼多多分享 按钮实现
	addInvitePdd() {
		// var layer = instantiate(this.vitePddPre);
		// this.node.insertChild(layer, 100);
		// layer.setPosition(v3(0, 0));
		// MultiPlatform.getInstance().setAFEvent("open_pdd");
	}


	// 个人信息 按钮实现
	addUserInfoLayer() {
		// 显示界面
		// test
		SceneManager.getInstance().showWaitLayer(10)
		HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/userinfo", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
			log("[addUserInfoLayer] info", info)
			SceneManager.getInstance().hideWaitLayer()
			if (!err && info) {
				if (info.code == 200) {
					HallHttpDataMgr.getInstance().hallvipInfo = info.data;
					var layer = instantiate(this.userInfoPrefab);
					this.node.insertChild(layer, 10);
					layer.setPosition(v3(0, 0));
				}
			} else {
				log("[addUserInfoLayer] http error")
			}
		})
	}

	// 刷新金币实现
	reloadGold() {

		// ExternalFun.getToastLayer().showToast(2, "GlobalLanText.getStr()");
		// let bundleName = "HALLOWEEN"
		// let kindname = "Halloween"
		// assetManager.loadBundle(bundleName, (err, bundle) => {
		// 	log("loadBundle", err)
		// 	log("loadBundle", bundle)
		// 	if (!err) {
		// 			SceneManager.getInstance().showWaitLayer();
		// 			GlobalUserItem.SCENE_TAG = PublicDefine.SCENE_TAG_GAME;
		// 			SceneManager.getInstance().runGameScene(kindname, "images", bundle, () => {
		// 					SceneManager.getInstance().hideWaitLayer();
		// 			});
		// 	}
		// });
		// test
		// let p1 = v3(this.RoomTopSp.testNode.position)
		// let p2 = v3(0,0)
		// let p3 = v3(500,0)
		// ExternalFun.bezierTo(this.RoomTopSp.testNode,2, p1,p2,p3).start()
		// return

		this.RoomTopSp.setGoldNum("loading");
		this.queryUserScoreInfo();
		this.RoomTopSp.setBonusNum("loading");
		this.queryUserBonus();
		this.refreshTopUpAction();
	}

	requestReportPixel(){
		if(sys.isBrowser){
			log("[requestReportPixel]")
			HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "lucyallmain/reportPixel", "userid=" + GlobalUserItem.dwUserID, (err, info) => {
			log("[requestReportPixel] info", info)
				if (!err && info) {
					if (info.code == 200) {
						log("[requestReportPixel] data", info.data)

						// @ApiModelProperty(value="是否上报" )
						// Boolean isReport;
						// @ApiModelProperty(value="金币" )
						// BigDecimal score;
						// @ApiModelProperty(value="是否新用户" )
						// Boolean isNewUser;

						// OKSpinPix 是否上报接口
						// isReport = true  就是需要上报, isNewUser = true 新用户
						let idt = info.data
						if(idt.isReport){
							if(idt.score){
								// 上报分数
								MultiPlatform.getInstance().sendPixelMoneyEvent(idt.score, idt.isNewUser, idt.currency)
							}
						}
					}
				} else {
					log("[addUserInfoLayer] http error")
				}
			})
		}
	}

	queryUserScoreInfo() {
		var self = this
		let callback = function (isSucc, score) {
			if (isSucc) {
				if (Number(score) != Number(GlobalUserItem.lUserScore)) {
					// 金币数有变动
					// show ani?
					self.requestReportPixel()

					self.showGoldAni(Number(score) - Number(GlobalUserItem.lUserScore))
					GlobalUserItem.lUserScore = score;
					
				}
				// test
				// self.showGoldAni(Number(score) - Number(GlobalUserItem.lUserScore))
				// 更新房间列表
				// if self.Node__roomlist:getChildrenCount() > 0 then
				// 	self.Node__roomlist:getChildByName("NewRoomInfo"):refreshRoomList()
				// end
				// log("[queryUserScoreInfo] GlobalUserItem.lUserScore", GlobalUserItem.lUserScore)
				// 通知更新金币 
				ExternalFun.getEventCenter().emit("UPDATE_GOLD");
			}
		}
		HttpMgr.getInstance().queryUserScoreInfo(callback);
	}

	onShowHallGoldAni(event) {
		this.showGoldAni(0)
	}

	showGoldAni(moneyAdd) {
		if (!ExternalFun.checkNodeInMem(this.node)) {
			return
		}
		if (!GlobalUserItem.isFromShopRecharge) {
			log("[showGoldAni] only shop rechage")
			return
		}
		GlobalUserItem.isFromShopRecharge = false
		log("[showGoldAni] moneyAdd", moneyAdd)
		let wdPos = GlobalUserItem.posArr.pop()
		if (!wdPos) {
			let wNode = this.RoomTopSp.btn_Recharge.node;
			wdPos = wNode.parent.getComponent(UITransform).convertToWorldSpaceAR(wNode.position)
			wdPos.x += 50
			wdPos.y += 40
		}
		// moneyAdd = Math.abs(moneyAdd);
		// no money
		ExternalFun.getEventCenter().emit("SHOW_COIN_ANI", { cash: 0, wordPos: wdPos })
		ExternalFun.getEventCenter().emit("REFRESH_MY_VIP_FRAME")
	}

	refreshGoldAndEmail() {
		this.queryUserScoreInfo();
		this.onUpdataMail();
	}
	// 转盘
	addTurntable() {
		// 显示
		log("[addTurntable]")
		SceneManager.getInstance().showWaitLayer()
		// 获取 转盘 数据
		let param = "dynamicPassword=" + GlobalUserItem.szDynamicPass + "&userId=" + GlobalUserItem.dwUserID;
		let httphdUrl = PublicDefine.MAIN_URL_HEAD + "turntable/info";
		HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, param, (err, pInfo) => {
			SceneManager.getInstance().hideWaitLayer()
			log(pInfo)
			if (pInfo.code == 200) {
				HallHttpDataMgr.getInstance().turntableInfo = pInfo.data;
				// 显示界面
				var layer = instantiate(this.turntablePre);
				layer.name = "Turntable";
				this.node.insertChild(layer, 100);
				layer.active = true;
				layer.setPosition(v3(0, 0));
			} else {
				// 提示错误信息
				ExternalFun.getToastLayer().showToast(2, pInfo.msg);
			}
		})
	}

	// 储蓄罐
	addCashbackLayer() {

		// 显示
		// SceneManager.getInstance().showWaitLayer()
		// // 获取 储蓄罐 数据
		// let param = "dynamicPassword=" + GlobalUserItem.szDynamicPass + "&userId=" + GlobalUserItem.dwUserID;
		// let httphdUrl = PublicDefine.MAIN_URL_HEAD + "bonus/info";
		// HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, param, (err, pInfo) => {
		// 	SceneManager.getInstance().hideWaitLayer()
		// 	log("储蓄罐数据", pInfo.data)
		// 	if (pInfo.code == 200) {
		// 		// 存储数据
		// 		HallHttpDataMgr.getInstance().bonusDataInfo = pInfo.data;

		// 		// 显示界面
		// 		var pre = instantiate(this.cbackLaPre);
		// 		pre.name = "AddCashback";
		// 		pre.active = true;
		// 		this.node.insertChild(pre, 10);

		// 	} else {// 提示错误信息
		// 		ExternalFun.getToastLayer().showToast(2, pInfo.msg);
		// 	}
		// })
	}
	//填写商城cpf
	addShopModify() {
		// var layer = instantiate(this.shopModifyPre);
		// layer.name = "shopModify"
		// this.node.insertChild(layer, 101);
		// layer.setPosition(v3(0, 0));
	}
	// 商城操作
	addAddCashLayer() {
		let self = this;
		let callBack = function (err, pInfo) {
			log("[addAddCashLayer]", pInfo)
			if (pInfo && pInfo.code == 200) {
				HallHttpDataMgr.getInstance().shopConfList = pInfo.data;

				// 显示商城
				var layer = instantiate(self.shopHallLayer);
				self.node.insertChild(layer, 100);
				layer.setPosition(v3(0, 0));

			} else {// 提示错误信息
				ExternalFun.getToastLayer().showToast(2, pInfo.msg);
			}
		}

		// 请求商城信息
		HttpMgr.getInstance().getShopInfo(callBack);
	}

	addRecordLayer() {
		// var layer = instantiate(this.shopRecordPre);
		// this.node.insertChild(layer, 101);
		// layer.setPosition(v3(0, 0));
	}

	updateActConfig() {
		// todo
		// GlobalUserItem.m_gActivityConfig
		// data

	}
	addEventCenterLayer() {
		// if (!GlobalUserItem.m_gActivityConfig || GlobalUserItem.m_gActivityConfig.length < 0) {
		// 	log("[addEventCenterLayer] not found activity info")
		// 	this.reqGetActiviyInfo(() => {
		// 		var layer = instantiate(this.eventCenter_per);
		// 		layer.name = "EventCenter";
		// 		this.node.insertChild(layer, 101);
		// 		layer.setPosition(v3(0, 0));
		// 	})
		// 	return
		// }
		// var layer = instantiate(this.eventCenter_per);
		// layer.name = "EventCenter";
		// this.node.insertChild(layer, 101);
		// layer.setPosition(v3(0, 0));
	}

	freshSeleCallBack() {
		// if (!GlobalUserItem.m_gActivityConfig || GlobalUserItem.m_gActivityConfig.length < 0) {
		// 	log("[freshSeleCallBack] not found activity info")
		// 	this.reqGetActiviyInfo(() => {
		// 		let actInfo = GlobalUserItem.getActInfoByName("firstRecharge")
		// 		if (actInfo && actInfo.data.isSwitch && !actInfo.data.isShop) {
		// 			// show shop
		// 			this.addFirstCharge()
		// 		} else {
		// 			this.addAddCashLayer()
		// 		}
		// 	})
		// 	return
		// }
		// let actInfo = GlobalUserItem.getActInfoByName("firstRecharge")
		// if (actInfo && actInfo.data.isSwitch && !actInfo.data.isShop) {
		// 	// show shop
		// 	this.addFirstCharge()
		// } else {
		// 	this.addAddCashLayer()
		// }
		this.addFirstCharge()
	}

	addVipCenterLayer() {
		// req vip info
		log("[addVipCenterLayer]")
		// SceneManager.getInstance().showWaitLayer(10);
		// HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getVipLevelInfo", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
		// 	SceneManager.getInstance().hideWaitLayer()
		// 	log("[addVipCenterLayer] info", info)
		// 	if (!err && info) {
		// 		if (info.code == 200) {

		// 			HallHttpDataMgr.getInstance().hallvipInfo = info.data;

		// 			var layer = instantiate(this.vipCenterLayer);
		// 			layer.name = "VipCenter";
		// 			this.node.insertChild(layer, 101);
		// 			layer.setPosition(v3(0, 0));
		// 		} else {
		// 			ExternalFun.getToastLayer().showToast(1.5, info.msg)
		// 		}
		// 	} else {
		// 		log("[getVipLevelInfo] http error")
		// 	}
		// })

		this.showVipNewLayer()
	}

	showVipNewLayer() {
		// req info

		SceneManager.getInstance().showWaitLayer(10);
		HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/userinfo", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
			SceneManager.getInstance().hideWaitLayer()
			log("[showVipNewLayer] info", info)
			if (!err && info) {
				if (info.code == 200) {
					HallHttpDataMgr.getInstance().hallvipInfo = info.data
					if (ExternalFun.checkNodeInMem(this.node)) {
						var layer = instantiate(this.vipNewLayer);
						this.node.insertChild(layer, 101);
						layer.setPosition(v3(0, 0));
					}
				} else {
					ExternalFun.getToastLayer().showToast(1.5, info.msg)
				}
			} else {
				log("[getVipLevelInfo] http error")
			}
		})
	}

	addRoomListLayer(event) {
		// slot game no game room list
		log("[slot game no game room list]")
		return

		// let info = event.info
		// var layer = instantiate(this.roomList);
		// // this.RoomTopSp.roomLayerNode.insertChild(layer, 10);
		// this.menuNode.insertChild(layer, 20)
		// layer.setPosition(v3(0, 0));

		// this._gameListLayer.getComponent(GameListLayer).setRoomList(layer);

		// layer.getComponent(RoomListLayer).setGameList(this._gameListLayer);

		// GlobalUserItem.nClientVersion = info["clientVersion"];
		// let rooms = info["roomls"];
		// let kindID = info["kindId"];

		// log("[addRoomListLayer] rooms", rooms)
		// layer.getComponent(RoomListLayer).setRoomInfo(rooms, kindID, info.note);
	}
	// Withdraw 提现按钮的实现
	addWithoutLayer() {

		if (GlobalUserItem.bGGcheck == 1 || GlobalUserItem.bOpenWithdraw == false) return;

		// let self = this;
		// let nTime = Math.floor(new Date().getTime() / 1000);
		// let httphdUrl = PublicDefine.MAIN_URL_HEAD + "bind/withdrawalsInfo";
		// let params = "userId=" + GlobalUserItem.dwUserID + "&time=" + nTime + "&signature=" + GlobalUserItem.getPaySignature(nTime);
		// SceneManager.getInstance().showWaitLayer(10);
		// HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo) => {
		// 	SceneManager.getInstance().hideWaitLayer()
		// 	log("[addWithoutLayer] pInfo", pInfo)
		// 	if (!err && pInfo) {
		// 		// 存储数据
		// 		let pData = pInfo.data;
		// 		HallHttpDataMgr.getInstance().withdrawInfo = pData;
		// 		// 如果存在提现界面，先移除
		// 		// if (self.node.getChildByName("Withdraw")) {
		// 		// 	self.node.getChildByName("Withdraw").removeFromParent();
		// 		// }

		// 		// 显示提现界面
		// 		var layer = instantiate(this.wfnrback);
		// 		layer.name = "Withdraw"
		// 		self.node.insertChild(layer, 20);
		// 		layer.setPosition(v3(0, 0));
		// 	}
		// })
		// let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/bind/getBankName";
		// let params = "userId=" + GlobalUserItem.dwUserID;
		// SceneManager.getInstance().showWaitLayer(10);
		// HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo) => {
		// 	SceneManager.getInstance().hideWaitLayer()
		// 	if (!err && pInfo) {
		// 		// 存储数据
		// 		log("[addWithoutLayer] info", pInfo)
		// 		// this.m_bankNameList = pInfo.data
		// 		HallHttpDataMgr.getInstance().withDrawNameList = pInfo.data
		// 		if (ExternalFun.checkNodeInMem(this.node)) {
		// 			var layer = instantiate(this.wfnrback);
		// 			layer.name = "Withdraw"
		// 			this.node.insertChild(layer, 20);
		// 			layer.setPosition(v3(0, 0));
		// 		}
		// 	}
		// })
		if (ExternalFun.checkNodeInMem(this.node)) {
			var layer = instantiate(this.wfnrback);
			layer.name = "Withdraw"
			this.node.insertChild(layer, 20);
			layer.setPosition(v3(0, 0));
		}



	}
	// 打开客服
	addServiceLayer() {
		var layer = instantiate(this.servicePrefab);
		this.node.insertChild(layer, 10);
		layer.setPosition(v3(0, 0));
	}

	addBdPhoneLayer() {
		// var layer = instantiate(this.bdphonePre);
		// this.node.insertChild(layer, 10);
		// layer.setPosition(v3(0, 0, 0));

		// ExternalFun.openLayerAction2(layer)
	}

	addwbRoomLayer(event) {
		// var layer = instantiate(this.webroomPer);
		// this.node.insertChild(layer, 10);
		// layer.getComponent(WebGameRoom).initInfo(event.info)
		// layer.setPosition(v3(0, 0));
	}

	private m_webGameLayer = null;
	addStartWebGame(event) {

		// log("[addStartWebGame] error")
		// return
		//"https://funky-test.ttstations.com/Game/Fish_CaptainMoney?token=f0dc9397-d54c-4727-8e3a-7c3233108549&platformId=4&language=en&gameCode=CaptainMoney&hideBackButton=0&reloadOnIdle=0&hideCurrency=0&hideRotateHint=0&hideHistory=0&redirectUrl=https://game.dopagame.com/tp666lol"
		// let urllink = "https://game.dopagame.com?game_id=17&platform=JJ001&demo=true&lobbyUrl=https://game.dopagame.com/tp666lol&bet=5&landscape=true"
		let urllink = event.urllink;
		log("[addStartWebGame] urllink", urllink);
		log("[addStartWebGame] platform", event.platform)
		log("[addStartWebGame] screenType", event.screenType)

		let webUrl = ""
		let gameWidth = 0;
		let gameHeight = 0;
		let screenType = 0;
		if (event.platform == 3) {
			let retTb = []
			retTb.push("token=" + urllink["token"])
			webUrl = urllink["gameUrl"] + "?" + retTb.join("&")
			// test
			// webUrl = "https://funky-test.ttstations.com/Game/Slot_CaishensFortune/?token=c2836e4d-39fe-4b19-9062-232608d1265c&platformId=4&language=en&gameCode=CaishensFortune&hideBackButton=0&reloadOnIdle=0&hideCurrency=0&hideRotateHint=0&hideHistory=0&redirectUrl="
			gameWidth = urllink["suggestedViewWidth"]
			gameHeight = urllink["suggestedViewHeight"]
			screenType = gameWidth > gameHeight ? 2 : 1;
			// 修改 适配策略？
			// 特判一些 游戏id
			let rGameId = Number(event.gameId);
			let spGameId = [190261, 190263, 880261]
			if (spGameId.includes(rGameId)) {
				screenType = 2;
			}
		}
		// if (!screenType) { screenType = 2 }
		log("[addStartWebGame] webUrl", webUrl);
		log("[addStartWebGame] screenType", screenType);
		// 用浏览器进入
		// MultiPlatform.getInstance().onGetWebUrl(webUrl, screenType);
		SceneManager.getInstance().hideWaitLayer()
		MultiPlatform.getInstance().startGameWebView(webUrl, screenType);


		// if(sys.isNative){
		// 	// android deal
		// 	return
		// }
		// // 游戏内部打开
		// let la = instantiate(this.netWebGame)
		// la.getComponent(HallWebGame).setWebViewUrl(webUrl)
		// // la.getComponent(HallWebGame).setScreenType(screenType)
		// la.getComponent(HallWebGame).setWidthAndHeight(gameWidth, gameHeight)
		// la.setPosition(v3(0))
		// this.node.insertChild(la, 999)



		// default 横屏
		//if (!screenType) { screenType = 2 }
		//  MultiPlatform.getInstance().onGetWebUrl(webUrl, screenType);
		// test h5
		// let la = instantiate(this.netWebGame)
		// la.getComponent(HallWebGame).setWebViewUrl(urllink)
		// la.getComponent(HallWebGame).setScreenType(screenType)

		// la.setPosition(v3(0))
		// this.node.insertChild(la, 1)

	}
	// add first pop
	addFirstEnterPop() {
		let layer = instantiate(this.firstRegiLayer)
		this.node.insertChild(layer, 101)
		layer.setPosition(v3(0))
	}

	// first charge
	addFirstCharge(event = null) {
		// 还有首充活动
		if(GlobalUserItem.m_HaveFirstCharge){
			var layer = instantiate(this.firstChargePre);
			layer.name = "FirstCharge";
			this.node.insertChild(layer, 101);
			layer.setPosition(v3(0, 0));
			if (event) {
				layer.getComponent(FirstRecharge).setCloseShowShopLayer(event.show)
			}
		}else{
			this.addAddCashLayer()
		}
	
	}
	//破产活动
	addBankruptcyActivity(event = null) {
		// var layer = instantiate(this.bankruptcyActivityPre);
		// layer.name = "BankruptcyActivity"
		// this.node.insertChild(layer, 10);
		// layer.setPosition(v3(0, 0));
	}
	//限时活动
	addLimitedTimeGiftActivity(event = null) {
		// var layer = instantiate(this.limitedTimeGiftActPre);
		// layer.name = "LimitedTimeActivity"
		// this.node.insertChild(layer, 10);
		// layer.setPosition(v3(0, 0, 0));
	}
	addCloseWebGame(event) {
		if (this && this.node) {
			if (this.m_webGameLayer) {
				this.m_webGameLayer.removeFromParent();
				this.m_webGameLayer = null;
			}
		}
	}
	////////////////////////////////////////////////////////Abandoned
	//初始化广告
	// initADLayer() {
	// 	// var content = this.pageView.content;
	// 	this.pageView.node.zIndex = 10;
	// 	// content.removeAllChildren();
	// 	this.pageView.removeAllPages();
	// 	//添加广告
	// 	var num = GlobalUserItem.listAD.length;
	// 	if (0 == num) {
	// 		return;
	// 	}

	// 	var self = this;
	// 	for (let i = 0; i < num; i++) {
	// 		var info = GlobalUserItem.listAD[i];
	// 		var self = this;
	// 		loader.load({ url: info.ResourceURL, type: 'png' }, function (err, texture) {
	// 			// Use texture to create sprite frame
	// 			if (err)
	// 				return;
	// 			var node = new Node("ad" + i);
	// 			self.pageView.addPage(node);

	// 			var spr = node.addComponent(Sprite);
	// 			spr.spriteFrame = new SpriteFrame(texture);
	// 			spr.trim = false;

	// 			//注册事件
	// 			node.on(Node.EventType.TOUCH_END, self.adCallback, self);
	// 		});
	// 	}
	// }

	// getDalySign(data:CMD_GP_CheckInInfo){
	// 	log("getDalySign");
	// 	if(!data.bTodayChecked&&!GlobalUserItem.bGGcheck&&LogonInfo.logonType != PublicDefine.PlatformID_VISITOR){
	// 		// this.addSignLayer();
	// 		var layer = instantiate(this.SignLayerPre);
	// 		this.node.insertChild(layer, 100);
	// 		layer.setPosition(v3(0, 0));
	// 	}
	// }

	// getDalySign_30Days(data:CMD_GP_CheckInInfo_30Days){
	// 	log("getDalySign_30Days");
	// 	if(!data.bTodayChecked&&!GlobalUserItem.bGGcheck&&LogonInfo.logonType != PublicDefine.PlatformID_VISITOR){
	// 		var layer = instantiate(this.SignLayer30DaysPre);
	// 		this.node.insertChild(layer, 100);
	// 		layer.setPosition(v3(0, 0));
	// 		var signSp = layer.getComponent(DailySign_30Days);
	// 		signSp.getDalySign(data);
	// 	}
	// }
	// getWeekAddConf(){
	// 	HttpMgr.getInstance().getWeekAddConfig((err,data)=>{
	// 		WeekAddConf.cbEventStop = data.cbEventStop;
	// 		WeekAddConf.ConfigID = data.ConfigID;
	// 		WeekAddConf.PayAmount = data.PayAmount;
	// 		WeekAddConf.OnceGetScore = data.OnceGetScore;
	// 		WeekAddConf.AllTimes = data.AllTimes;
	// 		WeekAddConf.cbJoin = data.cbJoin;
	// 		WeekAddConf.LeftTimes = data.LeftTimes;
	// 		WeekAddConf.TodayGet = data.TodayGet;
	// 		this.RoomTopSp.initWeekAddNode();
	//     });
	// }
}
