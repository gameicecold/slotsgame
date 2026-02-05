// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, Node, EditBox, Button, log } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../../Script/Net/HttpMgr";
import { PmdRot } from "../PmdRot";
import FreeCashInvite from "./FreeCashInvite";
import FreeCashInviteList from "./FreeCashInviteList";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";
import { GameListLayer } from '../../Client/GameListLayer';

@ccclass('FreeCashLayer')

export default class FreeCashLayer extends Component {

    @property(Label)
    textNumLb: Label = null;

    @property(Label)
    textNumLb1: Label = null;

    @property(Node)
    close_btn:Node = null;

    @property(EditBox)
    inputCode_box:EditBox = null;

    @property(Label)
    inputStr:Label = null;

    @property(Node)
    bindingBtn:Node = null;

    @property(Node)
    withDrawBtn:Node = null

    @property(Node)
    invListBtn:Node = null;

    @property(Node)
    clickAgainBtn:Node = null;

    @property(Node)
    panelRootNode:Node = null;

    @property(Node)
    drawInfoLayer:Node = null;

    @property(Node)
    inviteRList:Node = null;

    @property(Node)
    pmdNode:Node = null;

    @property(Label)
    lbInfo: Label []= [];
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        
        this.lbInfo.forEach((element,index)=>{
            element.string = GlobalLanText.getStr("freeCashLayer_uiStr"+index)
        })
        this.close_btn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);

        this.bindingBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.withDrawBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.invListBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.clickAgainBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);

        this.reqActInfo();
        this.reqAwardNotice()
    }

    // update (dt) {}

    btnCallBack(event){
        let btn = event.target
        if(btn == this.close_btn){
            AudioPlay.getInstance().playWindowSound(0);

            this.panelRootNode.removeFromParent()
            
        }else if(btn == this.bindingBtn){
            this.reqBindFriendShareCode()
        }else if(btn == this.withDrawBtn){
            if(!this.m_actInfoData){
                log("[not found m_actInfoData]")
                return
            }
            if(this.m_actInfoData.grandTotal < 200){
                this.drawInfoLayer.active = true;
                this.drawInfoLayer.getComponent(FreeCashInvite).initInviteData(this.m_actInfoData)
            }else{
                this.reqTransfer()
            }

        }else if(btn == this.invListBtn){
            // todo
            this.inviteRList.active = true;
            this.inviteRList.getComponent(FreeCashInviteList).initListData(this.m_actInfoData)
        }else if(btn == this.clickAgainBtn){
            let shNode = this.clickAgainBtn.getChildByName("common_select_2")
            shNode.active = !shNode.active
        }
    }

    private m_actInfoData = null;
    reqActInfo(){
        SceneManager.getInstance().showWaitLayer(10)
        let params = []
        params.push("dynamicPassword=" + GlobalUserItem.szDynamicPass)
        params.push("userId=" + GlobalUserItem.dwUserID)

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/duoduo/info", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                log("[reqActInfo] info", info)
                this.m_actInfoData = info.data;
                this.initActInfo(info.data)
            }else{
                log("req pdd info error")
            }
        })

    }

    initActInfo(idata){
        let cashI = 200 - idata.grandTotal

        this.textNumLb1.node.active = cashI <= 0;
        this.textNumLb.node.active = cashI > 0;

        if(cashI > 0){
            this.textNumLb.string = GlobalLanText.getStr("freeCashLayer_string2")+`${cashI.toFixed(2)}`+GlobalLanText.getStr("freeCashLayer_string2")
        }
        if(idata.parentCode != ""){
            // 已经绑定了
            this.inputStr.string = idata.parentCode;
        }

        this.inputStr.node.active = idata.parentCode != ""
        this.inputCode_box.node.active = idata.parentCode == ""
        this.bindingBtn.getComponent(Button).interactable = idata.parentCode == ""

        if(!GlobalUserItem.isBdPhone){
            this.bindingBtn.getComponent(Button).interactable = false;

            this.inputStr.node.active = true
            this.inputStr.string = GlobalLanText.getStr("freeCashLayer_string3")
            this.inputCode_box.node.active = false;
        }
    }

    reqBindFriendShareCode(){
        if(!this.bindingBtn.getComponent(Button).interactable){
            log("[cannot click reqBindFriendShareCode]")
            return
        }

        // start bind

        SceneManager.getInstance().showWaitLayer(10)
        let params = []
        params.push("machinelId=" + MultiPlatform.getInstance().getAndroidID())
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("sCode=" + this.m_actInfoData.parentCode)

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/duoduo/addPPDUser", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                if(info.msg == "SUCCESS"){
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("freeCashLayer_str1"))

                    this.bindingBtn.getComponent(Button).interactable = false;
                    this.inputStr.node.active = true;
                    this.inputCode_box.node.active = false;
                    this.inputStr.string = this.m_actInfoData.parentCode;

                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("req pdd info error")
            }
        })
    }

    reqTransfer(){
        SceneManager.getInstance().showWaitLayer(10)
        let params = []
        params.push("machinelId=" + MultiPlatform.getInstance().getAndroidID())
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("dynamicPassword=" + GlobalUserItem.szDynamicPass)

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/duoduo/transfer", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                if(info.msg == "SUCCESS"){
                    this.panelRootNode.removeFromParent()

                    ExternalFun.getEventCenter().emit("openwithd")
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("reqTransfer info error")
            }
        })
    }

    reqAwardNotice(){

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/share/fastCountPdd", "userId=" + GlobalUserItem.dwUserID, (err, info)=>{
            if(!err && info){
                if(info.msg == "SUCCESS"){
                    log("[reqAwardNotice] info", info)
                    let strTb = info.data.notices.replace(/\n/g, "").split("^")
                    this.pmdNode.getComponent(PmdRot).onGetPlazaNoticeNew(strTb)
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("reqTransfer info error")
            }
        })
    }
}
