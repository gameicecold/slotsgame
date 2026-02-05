import { _decorator, Component, instantiate, Label, log, Node, ScrollView, Sprite, SpriteAtlas, tween, UITransform, v2, v3 } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../../Script/Net/HttpMgr";
import { HallHttpDataMgr } from "../../External/HallDataMgr";
import VipCenterItem from "./VipCenterItem";
import { GlobalLanText } from '../../../../../Script/Lan/GlobalLanText';
import { AudioPlay } from '../../../../../Script/External/AudioPlay';

@ccclass('VipCenterLayer')

export default class VipCenterLayer extends Component {

    @property(Node)
    imgTitle1: Node = null;
    @property(Node)
    imgYourLevel: Node = null;
    @property(Node)
    imgNextLevel: Node = null;
    @property(Node)
    imgTitle2: Node = null;

    @property(Label)
    vipLb1: Label = null;

    @property(Label)
    vipLb2: Label = null;

    @property(Node)
    close_btn: Node = null;

    @property(Label)
    perLb: Label = null;

    @property(Node)
    perBar:Node = null;

    @property(Node)
    vipListItem:Node = null

    @property(ScrollView)
    vipDetailList:ScrollView = null;

    @property(SpriteAtlas)
    vipSpArr:SpriteAtlas = null;

    // LIFE-CYCLE CALLBACKS:

    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.initLanguage()
    }

    start () {
      
        ExternalFun.getEventCenter().on("HALL_GET_CASH_RECEIVE_AWARD", this.reqVipData, this)
        this.close_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.reqVipData();
        this.init()

        // AudioPlay.getInstance().playEffectCanStop("sound/other/viplan")
    }

    protected onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this)

        AudioPlay.getInstance().stopEffect1()
    }

    initRemote(){  
        ExternalFun.delayDisplayWindow(this.node,"VipCenterLayer")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_vipCenter = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/vipCenter/"
        let url_1 = url_vipCenter+"title_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.imgTitle1.getComponent(Sprite))
        //
        let url_2 =  url_vipCenter+"img_your_level.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.imgYourLevel.getComponent(Sprite)) 
        //
        let url_3 =  url_vipCenter+"next_level.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.imgNextLevel.getComponent(Sprite)) 
        //
        // let url_4 =  url_vipCenter+"img_tital.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.imgTitle2.getComponent(Sprite)) 
    }   
    initLanguage(){
        this.imgTitle2.children.forEach((element ,index) => {
            index = index+1
            element.getComponent(Label).string = GlobalLanText.getStr("VipCenterLayer_uiStr"+index)
        });
       
        
    }
    private m_vipInfo = null;
    init(){
        let vipInfo = HallHttpDataMgr.getInstance().hallvipInfo
        this.m_vipInfo = vipInfo;

        VipCenterItem.receivelevelAward = vipInfo.nowLevel;
        this.vipLb1.string = "" + vipInfo.nowLevel;
        this.vipLb2.string = "" + vipInfo.nextLevel;
        if(vipInfo.type == "recharge"){
            this.imgTitle2.getChildByName("Label1").getComponent(Label).string = GlobalLanText.getStr("VipCenterLayer_uiStr7")
            if(vipInfo.totalBets == 0){
                this.perBar.getComponent(UITransform).width = 0;
            }else{
                let allWd = this.perBar.children[0].getComponent(UITransform).width;
                this.perBar.getComponent(UITransform).width = allWd*(vipInfo.totalRecharge / vipInfo.nextRecharge)
            }
            this.perLb.string = `${ExternalFun.formatNumber(Number(vipInfo.totalRecharge))}/${ExternalFun.formatNumber(Number(vipInfo.nextRecharge))}`
        }else{
            if(vipInfo.totalBets == 0){
                this.perBar.getComponent(UITransform).width = 0;
            }else{
                let allWd = this.perBar.children[0].getComponent(UITransform).width;
                this.perBar.getComponent(UITransform).width = allWd*(vipInfo.totalBets / vipInfo.nextBets)
            }
            this.perLb.string = `${ExternalFun.formatNumber(Number(vipInfo.totalBets))}/${ExternalFun.formatNumber(Number(vipInfo.nextBets))}`
        }
    }

    reqVipData(){

        SceneManager.getInstance().showWaitLayer(10)
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getVipList", "userId=" + GlobalUserItem.dwUserID, (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                if(info.code == 200){
                    this.initVipView(info.data)
                }else{
                    this.node.removeFromParent();
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[reqVipData] error")
            }
        })
    }
    // update (dt) {}

    initVipView(info){
        log("[initVipView] info", info)
        this.vipDetailList.content.removeAllChildren()

        for (let index = 0; index < info.length; index++) {
            let vipItem = instantiate(this.vipListItem)
            vipItem.getComponent(VipCenterItem).setMyLevelInfo(HallHttpDataMgr.getInstance().hallvipInfo)
            vipItem.getComponent(VipCenterItem).initInfo(info[index])
            vipItem.getComponent(VipCenterItem).initVipSp(this.vipSpArr.getSpriteFrame(`img_vip_${info[index].level}`))
            vipItem.setPosition(v3(0,0,0))
            vipItem.active = true;
            this.vipDetailList.content.addChild(vipItem)
        }    
        
        tween(this.node)
        .delay(1/60)
        .call(()=>{
            var testLevel = VipCenterItem.receivelevelAward;
            log("[initVipView] testlevel", testLevel)
            var offY = this.vipListItem.getComponent(UITransform).height*testLevel + 5*testLevel
            this.vipDetailList.scrollToOffset(v2(0, offY), .1)
        })
        .start()
    }

    btnCallback(event){
        if(event.target == this.close_btn){
            this.node.removeFromParent()

            ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
        }
    }
}
