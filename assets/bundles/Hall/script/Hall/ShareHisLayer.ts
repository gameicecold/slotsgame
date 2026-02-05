import { _decorator, Component, Button, ToggleContainer, Node, ScrollView, Toggle, Label, log, Sprite, assetManager, instantiate, v3, SpriteAtlas } from 'cc';
const { ccclass, property } = _decorator;

// import { pid } from "process";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';
// // Transaction History 交易历史记录界面，在邀请界面内

@ccclass('ShareHisLayer')
export class ShareHisLayer extends Component {
    @property(Label)
    lbTitle: Label = null;
    @property(Label)
    lbTogg1: Label[] = [];
    @property(Label)
    lbTogg2: Label[] = [];
    @property(Label)
    lbPage1: Label[] = [];
    @property(Label)
    lbPage2: Label[] = [];
    @property(Label)
    lbSelectDay: Label[] = [];

    @property(Button)
    bclosHis: Button | null = null;
    @property(ToggleContainer)
    onTogEat: ToggleContainer | null = null;
    @property(Node)
    pageone: Node | null = null;
    @property(Node)
    pagetwo: Node | null = null;
    @property(ScrollView)
    crolistone: ScrollView | null = null;
    @property(Node)
    ropitemone: Node | null = null;
    @property(ScrollView)
    crolisttwo: ScrollView | null = null;
    @property(Node)
    ropitemtwo: Node | null = null;
    @property(Node)
    cremptytwo: Node | null = null;
    @property(Node)
    dayselectBtn: Node | null = null;
    @property(Node)
    daylistPanel: Node | null = null;
    @property(Node)
    dayClickPanel: Node | null = null;

    @property(SpriteAtlas)
    spriteBg:SpriteAtlas = null;

    // 当前页签
    private _totyoe: number = 1;
    // my bonus信息
    private _myBonusData = null;
    // referral信息
    private _referralsData = null;
    private _selectDay = 7;
    onLoad() {
        this.initLanguage()
        // 添加页签按钮的监听
        this.addContain();

        this.adevt();

        // 设置页签显示
        this._totyoe = 1;
        this.onTogEat.node.children[0].getComponent(Toggle).isChecked = true;
        this.changeITog();

        for (let index = 0; index < this.daylistPanel.children.length; index++) {
            this.daylistPanel.children[index]["data"] = index;
            this.daylistPanel.children[index].on(Node.EventType.TOUCH_END, this.onSelectDay, this);
        }
    }
    protected onEnable(): void {

    }
    protected onDisable(): void {
        // ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage() {
        this.lbTitle.string = GlobalLanText.getStr("shareHisLayer_uiStr1")
        this.lbTogg1.forEach(element => {
            element.string = GlobalLanText.getStr("shareHisLayer_uiStr2")
        })
        this.lbTogg2.forEach(element => {
            element.string = GlobalLanText.getStr("shareHisLayer_uiStr3")
        })
        this.lbPage1.forEach((ele, ix) => {
            let index = 4 + ix
            ele.string = GlobalLanText.getStr("shareHisLayer_uiStr" + index)
        })
        this.lbPage2.forEach((ele, ix) => {
            let index = 9 + ix
            ele.string = GlobalLanText.getStr("shareHisLayer_uiStr" + index)
        })
        this.lbSelectDay.forEach((ele, ix) => {
            let index = 16 + ix
            ele.string = GlobalLanText.getStr("shareHisLayer_uiStr" + index)
        })
        //
        let lbltotalbo = this.ropitemone.getChildByName("lbltotalbo")
        let lblrefrals = this.ropitemone.getChildByName("lblrefrals")
        let lblbbo = this.ropitemone.getChildByName("lblbbo")
        if (GlobalLanText.getLanguage() == "Brazil") {
            //默认位置
        } else if (GlobalLanText.getLanguage() == "Indonesia") {
            lbltotalbo.setPosition(v3(lbltotalbo.getPosition().x + 30, lbltotalbo.getPosition().y, lbltotalbo.getPosition().z))
            lblrefrals.setPosition(v3(lblrefrals.getPosition().x - 12, lblrefrals.getPosition().y, lblrefrals.getPosition().z))
            lblbbo.setPosition(v3(lblbbo.getPosition().x + 57, lblbbo.getPosition().y, lblbbo.getPosition().z))
        } else if (GlobalLanText.getLanguage() == "India") {
            lbltotalbo.setPosition(v3(lbltotalbo.getPosition().x - 30, lbltotalbo.getPosition().y, lbltotalbo.getPosition().z))
            lblrefrals.setPosition(v3(lblrefrals.getPosition().x - 18, lblrefrals.getPosition().y, lblrefrals.getPosition().z))
            lblbbo.setPosition(v3(lblbbo.getPosition().x + 10, lblbbo.getPosition().y, lblbbo.getPosition().z))
        }
    }
    adevt() {
        this.bclosHis.node.on(Node.EventType.TOUCH_END, this.onclsoeHis, this);

        this.dayselectBtn.on(Node.EventType.TOUCH_END, this.onBtnClick, this);
        this.dayClickPanel.on(Node.EventType.TOUCH_END, this.onBtnClick, this);
    }
    onSelectDay(event) {
        let lbStr = [7, 14, 30];
        let iData = event.target["data"]

        let gStr = event.target.getChildByName("str").getComponent(Label).string
        this.dayselectBtn.getChildByName("num").getComponent(Label).string = gStr;


        this.daylistPanel.active = false;
        if (this._selectDay == lbStr[iData]) {
            log("alread get")
            return
        }

        this._selectDay = lbStr[iData]
        // send request
        if (this._totyoe == 1) {
            this.sendDayList(this._selectDay)
        } else {

        }

    }
    onBtnClick(event) {
        this.daylistPanel.active = this.dayselectBtn == event.target
    }
    // 页签按钮的监听
    addContain() {
        for (let i = 0; i < this.onTogEat.node.children.length; i++) {
            var tg = this.onTogEat.node.children[i].getComponent(Toggle);
            if (tg) {
                var checkEventHandler = new Component.EventHandler();
                checkEventHandler.target = this.node; // 这个 node 节点是你的事件处理代码组件所属的节点
                checkEventHandler.component = "ShareHisLayer"
                checkEventHandler.handler = "ontgEvt";
                checkEventHandler.customEventData = "";
                tg.checkEvents.push(checkEventHandler);
            }
        }
    }
    // 页签按钮的点击
    ontgEvt(event) {
        if (event.target.name == "toggle1") {
            this._totyoe = 1;
        } else if (event.target.name == "toggle2") {
            this._totyoe = 2;
        }

        // 设置页签按钮状态
        this.changeITog();
    }
    //    // 设置页签对应显示
    changeITog() {
        if (this._totyoe == 1) {
            // 显示 My Bonus 信息
            this.pageone.active = true;
            this.pagetwo.active = false;

            // 先不显示内容
            this.crolistone.node.active = false;
            // 请求信息
            this.sendDayList(this._selectDay);

        } else if (this._totyoe == 2) {
            // 显示 Referral 信息
            this.pageone.active = false;
            this.pagetwo.active = true;

            // 先不显示内容
            this.crolisttwo.node.active = false
            this.cremptytwo.active = false;
            // 请求信息
            this.sendPersonList();
        }
    }
    // 关闭按钮
    onclsoeHis() {
        this.node.active = false;
    }
    //    // 请求 My Bonus 信息
    sendDayList(days = 7) {
        let self = this
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/agent/bonus/myBonus";
        let params = "userID=" + GlobalUserItem.dwUserID + "&dynamicPassword=" + GlobalUserItem.szDynamicPass + "&machineId="
            + MultiPlatform.getInstance().getAndroidID() + "&days=" + days;
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            if (!err && pInfo) {
                self._myBonusData = pInfo.data;
                if (self.setDaylist) {
                    self.setDaylist();
                }
            }
        })
    }
    // 请求 Referral 信息
    sendPersonList() {
        let self = this
        let headUrl = PublicDefine.MAIN_URL_HEAD + "/agent/bonus/referrals";
        let params = "userID=" + GlobalUserItem.dwUserID + "&dynamicPassword=" + GlobalUserItem.szDynamicPass + "&machineId="
            + MultiPlatform.getInstance().getAndroidID();
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(headUrl, params, (err, pInfo) => {
            SceneManager.getInstance().hideWaitLayer();
            if (!err && pInfo && pInfo.data) {
                self._referralsData = pInfo.data.list;
                if (self.setPersonList) {
                    self.setPersonList();
                }
            }
        });
    }
    // 设置 My Bonus 列表
    setDaylist() {
        if (this._myBonusData == null) return;
        this.crolistone.node.active = true;
        let content = this.crolistone.content;
        // 删除 scroll 多余项
        if (this._myBonusData.length < content.children.length) {
            for (let i = content.children.length - 1; i >= this._myBonusData.length; i--) {
                content.children[i].removeFromParent();
            }
        }
        let bundle = assetManager.getBundle('Hall');
        // 设置item信息
        for (let i = 0; i < this._myBonusData.length; i++) {
            let pItem = content.children[i];
            if (pItem == null) {
                pItem = instantiate(this.ropitemone);
                pItem.active = true;
                content.addChild(pItem);
            }

            let info = this._myBonusData[i];
            // let pPath = "images/gdHall/invitefriend/invite"
            // let lstr = ExternalFun.getAtlasSpriteFrame(pPath, `pic_table_${i % 2}`, bundle)
            let lstr = this.spriteBg.getSpriteFrame(`pic_table_${i % 2}`)
            pItem.getChildByName("pic_table_2").getComponent(Sprite).spriteFrame = lstr;
            pItem.getChildByName("lbltime").getComponent(Label).string = "" + info.date;
            pItem.getChildByName("lbltotalbo").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + info.totalBonus;
            pItem.getChildByName("lblrefrals").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + info.referrals;
            pItem.getChildByName("lblbbo").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + info.betBonus;
        }
    }
    //    // 设置 Referral 列表
    setPersonList() {
        // this._referralsData = [
        //     {gameID:1313, name:"hello world", state:"succ", todayBonus:50, totalBonus:1000},
        //     {gameID:1313, name:"hello world", state:"succ", todayBonus:50, totalBonus:1000},
        //     {gameID:1313, name:"hello world", state:"succ", todayBonus:50, totalBonus:1000},
        //     {gameID:1313, name:"hello world", state:"succ", todayBonus:50, totalBonus:1000},
        //     {gameID:1313, name:"hello world", state:"succ", todayBonus:50, totalBonus:1000},
        //     {gameID:1313, name:"hello world", state:"succ", todayBonus:50, totalBonus:1000},
        // ]
        if (this._referralsData == null || this._referralsData.length == 0) {
            // 显示空
            this.crolisttwo.node.active = false;
            this.cremptytwo.active = true;
            return
        } else {
            // 显示列表
            this.crolisttwo.node.active = true;
            this.cremptytwo.active = false;
        }
        let content = this.crolisttwo.content;
        // 删除 scroll 多余项
        if (this._referralsData.length < content.children.length) {
            for (let i = content.children.length - 1; i >= this._referralsData.length; i--) {
                content.children[i].removeFromParent();
            }
        }
        let bundle = assetManager.getBundle('Hall');
        // 设置item信息
        for (let i = 0; i < this._referralsData.length; i++) {
            let pItem = content.children[i];
            if (pItem == null) {
                pItem = instantiate(this.ropitemtwo);
                pItem.active = true;
                content.addChild(pItem);
            }

            let info = this._referralsData[i];
            // let pPath = "images/gdHall/invitefriend/invite"
            // let lstr = ExternalFun.getAtlasSpriteFrame(pPath,`pic_table_${i % 2 + 2}`, bundle)
            let lstr = this.spriteBg.getSpriteFrame(`pic_table_${i % 2 + 2}`)
            pItem.getChildByName("pic_table_2").getComponent(Sprite).spriteFrame = lstr;
            pItem.getChildByName("lblid").getComponent(Label).string = "" + info.gameID;
            pItem.getChildByName("lblname").getComponent(Label).string = "" + info.name;
            pItem.getChildByName("lblsta").getComponent(Label).string = "" + info.state;
            pItem.getChildByName("lbltodaybo").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + info.todayBonus;
            pItem.getChildByName("lbltotalbo").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + info.totalBonus;
        }
    }
}