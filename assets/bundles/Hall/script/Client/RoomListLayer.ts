import { _decorator, Component, ScrollView, Node, Prefab, Label, Sprite, log, assetManager, instantiate, UITransform, v3, v2, Layout, Button, SpriteAtlas } from 'cc';
const { ccclass, property } = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { WindowAction, TYPE_WINDOW_ACTION } from "../../../../Script/External/WindowAction";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { HallDataMgr } from "../External/HallDataMgr";
import { HallRoomItem } from "../Hall/RoomList/HallRoomItem";
import { GameListLayer } from "./GameListLayer";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HallHttpMgr } from "../External/HallHttpMgr";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';

@ccclass('RoomListLayer')

export class RoomListLayer extends Component {

	@property(ScrollView)
	scrollView: ScrollView = null;
	@property(Node)
	ccotent: Node = null;

	//林
	@property(Prefab)
	hallRoomItem: Prefab = null;

	@property(Label)
	titleClone: Label = null;
	@property(Node)
	titlePos: Node = null;

	@property(Node)
	titleNode:Node = null;

	@property(Node)
	cashBtn:Node = null;

	@property(Node)
	practiceBtn:Node = null;

	// @property(SpriteAtlas)
	// titlePicArr:SpriteAtlas = null

	@property(Sprite)
	title_bg:Sprite = null;

	public m_gameKind = 0;
	public m_gameKindType = 0;

	public roomList = [];

	public allRoomList = []
	public roomKindId = 0;
	public gameEngine = null;

	public m_tabRuleList = [];

	private buttonState = false;



	onLoad() {
		if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
	}

	start() {
	
		// after script
		log("[roomListlayer] start")
		//界面布局重新写--林
		this.gameEngine = GameFrameEngine.getInstance();

		//手写一下
		var info = Object.create(null);
		info.dwKindID = PublicDefine.wKingID_TeenPatti;
		info.wKindMask = 2;//同一种类型游戏不同玩法
		var info2 = Object.create(null);
		info2.dwKindID = PublicDefine.wKingID_TeenPatti;
		info2.wKindMask = 2;//同一种类型游戏不同玩法
		GlobalUserItem.listRule.push(info);
		GlobalUserItem.listRule.push(info2);
		//获取玩法
		if (GlobalUserItem.listRule.length > 0) {
			this.m_tabRuleList = GlobalUserItem.listRule;
		}

		this.cashBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
		this.practiceBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);

		AudioPlay.getInstance().playWindowSound(1);

		this.cashBtn.getChildByName("show").active = true
		this.practiceBtn.getChildByName("show").active = false

		let bundle = assetManager.getBundle('Hall');
		let pN = `game_title_${this.roomKindId}`
		if(this.roomKindId == 101){
			if(this.m_note == "TeenPatti"){
				pN = "game_title_101_1"
			}else{
				pN = "game_title_101_2"
			}
		}
		// this.title_bg.getComponent(Sprite).spriteFrame = ExternalFun.getAtlasSpriteFrame("images/gdHall/hallroomlist/hallgametitle",pN, bundle);
		// this.title_bg.getComponent(Sprite).spriteFrame = this.titlePicArr.getSpriteFrame(pN)

		this.initTitlePos(this.roomKindId)
		this.initRoomListNew(this.allRoomList["conventional"])
	}

	initRemote(){
        ExternalFun.delayDisplayWindow(this.node,"roomListLayer")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_NewRoomlist = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/NewRoomlist/" 
        //
        let url_1 =  url_NewRoomlist+"bt_cash_down.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.cashBtn.getComponent(Sprite))
        let url_2 =  url_NewRoomlist+"bt_practice_down.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.practiceBtn.getComponent(Sprite))
    }

	onDisable(): void {
		ExternalFun.getEventCenter().targetOff(this);
	}
	
	btnCallback(event){
		log("[btnCallback]")
		let tg = event.target;
		if(tg == this.cashBtn){
			let isShow = this.cashBtn.getChildByName("show").active
			if(isShow){
				return
			}
			this.cashBtn.getChildByName("show").active = !isShow
			this.practiceBtn.getChildByName("show").active = isShow
			if(!isShow){
				// todo
				this.initRoomListNew(this.allRoomList["conventional"])
			}
		}else if(tg == this.practiceBtn){
			let isShow = this.practiceBtn.getChildByName("show").active
			if(isShow){
				return
			}
			this.cashBtn.getChildByName("show").active = isShow
			this.practiceBtn.getChildByName("show").active = !isShow
			if(!isShow){
				// practice
				this.initRoomListNew(this.allRoomList["experience"])
			}
		}
	}

	private m_note = "";
	setRoomInfo(rooms, kindId, note){
		this.allRoomList = rooms;
		this.roomKindId = kindId;
		this.m_note = note
	}

	// 设置列表的小标题(wKindMask传递过来的值是kindId)
	private titleposlist = []; // 存放小标题的X坐标
	public initTitlePos(wKindMask) {
		this.titleposlist = [];
		// var titleNode = find("rmgdmid/titleNode", this.node);

		// 获取小标题信息
		var info = HallDataMgr.Roominfolist[wKindMask];
		if (!info) {
			log("[initTitlePos] not found")
			return
		}
		var titleList = info.titleList;
		var num = info.titleNum;
		if (num >= 3 && num <= 5) {
			// 获取存放坐标节点
			var posName = `pp${num}`;
			var poslist = this.titlePos.getChildByName(posName);

			// 创建小标题文字
			for (let i = 0; i < num; i++) {
				var title = titleList[i];
				var pre = instantiate(this.titleClone.node);
				pre.active = true;
				pre.setPosition(v3( poslist.children[i].position.x,0,0))
				//pre.x = poslist.children[i].x;
                           
				var label = pre.getComponent(Label);
				this.titleNode.addChild(pre);
				label.string = title;

				this.titleposlist.push(pre.position.x);
			}
		}
	}

	// 初始化房间列表
	public initRoomListNew(roomListInfo) {
		this.showRoomList(roomListInfo);
	}


	private _GameList: Node = null;
	public setGameList(node: Node) {
		this._GameList = node;
	}

	buttonLimit() {

		this.buttonState = true
		this.scheduleOnce(() => {
			this.buttonState = false
		}, 0.3);
	}

	// 显示房间列表
	showRoomList(list = []) {
		//获取content
		var content = this.ccotent;
		// content.removeAllChildren();
		this.roomList = [];
		//查找房间列表
		this.roomList = list;
		var num = 0;
		var childlength = content.children.length;

		// 先移除content里多余的item
		content.removeAllChildren()

		// 遍历列表
		for (let i=0; i<this.roomList.length; i++)
		{
			let cell = instantiate(this.hallRoomItem);
			cell.setPosition(v3(0,0,0))
			content.addChild(cell);
			cell.active = true;
			// 设置item的信息
			let HallRoomItemSp = cell.getComponent(HallRoomItem);
			HallRoomItemSp.setInfo(this.roomList[i]);

			HallRoomItemSp.btnPlay.node.on(Node.EventType.TOUCH_END, this.roomIconCallBack, this);
			HallRoomItemSp.btnPlay.node["info"] = this.roomList[i]

			HallRoomItemSp.updatePos(this.titleposlist);
		}
		
		if (this.roomList.length > 0)
		{
			// get the percent
			let myScore = GlobalUserItem.lUserScore;
			let maxLen = this.roomList.length
			let chIndex = 0
			for (var i = 0; i < maxLen; ++i) {
				if (this.roomList[i].minEnterScore/100 <= myScore) {
					if (this.roomList[i + 1] && myScore < this.roomList[i + 1].minEnterScore/100) {
						chIndex = i;
						break
					} else {
						chIndex = maxLen-1;
					}
				}
			}

			var layout = this.scrollView.content.getComponent(Layout);
			var maxheight = maxLen*content.children[0].getComponent(UITransform).height + layout.spacingY * (maxLen-1);
			content.getComponent(UITransform).height = maxheight
			if (maxheight > this.scrollView.node.getComponent(UITransform).height)
			{
				// 不能显示全部项，需要滚动
				var cur = chIndex * content.children[0].getComponent(UITransform).height + layout.spacingY * chIndex;
				this.scrollView.scrollToOffset(v2(0, cur), 0.1)
			}
		}
	}

	// 列表上按钮点击实现
	roomIconCallBack(event) {
		if (this.buttonState == true) {
			return;
		}
		var sender = event.target;
		if (sender.getComponent(Button).interactable == false) return;
		this.buttonLimit()
		log("roomIconCallBack");
		AudioPlay.getInstance().playWindowSound(1);

		// todo enter game
		let info = sender["info"]
		log("[roomIconCallBack] info", JSON.stringify(info))
		if (!info) {
			return
		}

		GlobalUserItem.gameKindId = info["kindID"];
		let kindId = info["kindID"];
		let roomLevel = info["roomLevel"];
		// use in game
		GlobalUserItem.roomInfo = info

		SceneManager.getInstance().showWaitLayer(10);
		// 获取游戏服务器信息
		HallHttpMgr.getInstance().getGameServerInfo(kindId, roomLevel, (err, data) => {
			SceneManager.getInstance().hideWaitLayer();
			log("[gameIconCallBackNew] err", err)
			log("[gameIconCallBackNew] data", JSON.stringify(data))

			let rData = data["data"]
			if (rData["reconnectedState"]) {
				// todo  重连
				// 锁房间
				GlobalUserItem.dwCurEnterGameLevel = rData["serverLevel"];
				let hostAddr = rData["svrAddr"]
				let gamePort = rData["svrPort"]
				GlobalUserItem.gameServerAddr = hostAddr;
				GlobalUserItem.gameServerPort = gamePort;
				GlobalUserItem.H5ServerAddr = rData["h5ServerAddr"]
				BaseFrame.getInstance().onCreateSocketNew(hostAddr, gamePort);
			} else {
				let hostAddr = rData["svrAddr"]
				let gamePort = rData["svrPort"]
				GlobalUserItem.gameServerAddr = hostAddr;
				GlobalUserItem.gameServerPort = gamePort;
				// connect gameServer
				// todo 一些处理吧
				GlobalUserItem.H5ServerAddr = rData["h5ServerAddr"]
				BaseFrame.getInstance().onCreateSocketNew(hostAddr, gamePort);
			}
			
		})
		return
	}

	// 关闭按钮实现
	onClickClose() {
		AudioPlay.getInstance().playWindowSound(0);

		if (this._GameList)
			this._GameList.getComponent(GameListLayer).setRoomList(null);

		WindowAction.getInstance().playAction(this.node, TYPE_WINDOW_ACTION.WINACTION_FADEOUT, () => {
			this.node.removeFromParent();
		});
	}
}
