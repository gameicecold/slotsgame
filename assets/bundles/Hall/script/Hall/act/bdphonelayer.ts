// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Node, EditBox, Label, Button, log, Sprite, v3 } from 'cc';
const {ccclass, property} = _decorator;

// import { info } from "console";
import { AudioPlay } from "../../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../../Script/Model/PublicDefine";
import { HttpMgr } from "../../../../../Script/Net/HttpMgr";
import { HUITYPE, PersistRootMgr } from "../../public/PersistRootMgr";
import HallGetCash from "../HallGetCash";
import {GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";
@ccclass('Bdphonelayer')

export default class bdphonelayer extends Component {

    @property(Node)
    nodeBg: Node = null;

    @property(Node)
    closeBtn: Node = null;

    @property(Node)
    subBtn: Node = null;

    @property(Node)
    optBtn: Node = null;

    @property(Node)
    otText:Node = null;

    @property(EditBox)
    phoneNum:EditBox = null

    @property(EditBox)
    optNum:EditBox = null

    @property(Node)
    cashlb:Node = null;
    // LIFE-CYCLE CALLBACKS:
    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.initLanguage()
    }

    start () {
      
        this.closeBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.optBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.subBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        this.cashlb.active = true;
        if(GlobalUserItem.bindphonereward != 0){
            this.cashlb.getComponent(Label).string = `${GlobalLanText.getStr("public_coin_str1")}${ExternalFun.formatNumber(Number(GlobalUserItem.bindphonereward))}`
        }
        //最大输入长度
        this.phoneNum.maxLength = Number(GlobalLanText.getStr("public_phonelength_str"))
        //
        this.phoneNum.placeholder = ""+GlobalLanText.getStr("bdphonelayer_uiStr1")
        this.optNum.placeholder = ""+GlobalLanText.getStr("bdphonelayer_uiStr2")
    }

    protected onDisable(): void {
        if(this.m_timer){
            clearInterval(this.m_timer);
            this.m_timer = null;
        }
        ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage(){
        if(GlobalLanText.getLanguage() == "India" ){
           //默认位置
        }else if(GlobalLanText.getLanguage() == "Indonesia" ){
            let lbcashlbPos = this.cashlb.getPosition()
            this.cashlb.setPosition(v3(lbcashlbPos.x+10,lbcashlbPos.y+5,lbcashlbPos.z))    
            //close
            let closeBtnPos = this.closeBtn.getPosition()
            this.closeBtn.setPosition(v3(closeBtnPos.x+10,closeBtnPos.y+15,closeBtnPos.z))    
        }else if(GlobalLanText.getLanguage() == "Brazil"){
            //默认位置
        }
    }
    initRemote(){  
        ExternalFun.delayDisplayWindow(this.node ,"bdphonelayer")
        let url_1 = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/bdphone/binding_phone_bg.png" 
        let  url_2 = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/bdphone/btn_submit.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.nodeBg.getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.subBtn.getComponent(Sprite)) // 
    }
    btnCallback(event){
        let targ = event.target
        if(targ == this.closeBtn){
            AudioPlay.getInstance().playWindowSound(0);
            this.node.removeFromParent();
        }else if(targ == this.subBtn){
            this.subBdPhone()

        }else if(targ == this.optBtn){
            this.getOptNum();
        }


    }
    private m_isback = false;
    subBdPhone(){
        let pStr = this.phoneNum.string;
        let opStr = this.optNum.string;

        if(GlobalLanText.getLanguage() == "India"){
            let retM = pStr.match(/[6-9]\d{9}/)
            if(!retM){
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("bdphoneLayer_str1"));
                return
            }
        }
       
        // if(GlobalLanText.getLanguage() == "Brazil"){
            if(pStr.length != Number(GlobalLanText.getStr("public_phonelength_str"))){
                ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("bdphonelayer_str4"));
                return
            }
        // }
        
        if(opStr == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("bdphoneLayer_str2"));
            return
        }

        if(opStr.length != 4){
            ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("bdphoneLayer_str3"));
            return
        }
        // if(this.m_isback){
        //     log("[subBdPhone] wait")
        //     return
        // }
        this.m_isback = true;
        let param = []
        param.push(`userId=${GlobalUserItem.dwUserID}`)
        param.push(`phone=${pStr}`)
        param.push(`code=${opStr}`)
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/bindPhone", param.join("&"),(err, info)=>{
            
            if(!err && info){
                if(Number(info['code']) == 200){
                    GlobalUserItem.isBdPhone = true;

                    // todo 展示领取的奖励
                    let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
                    lp.getComponent(HallGetCash).setCashNum(info['data'])
                    lp.getComponent(HallGetCash).showLayerType(0)

                    ExternalFun.getEventCenter().emit("REFRESH_ACT_CONFIG")
                    this.node.removeFromParent()
                    return
                }

                ExternalFun.getTipLayer().showTip(info['msg'],()=>{}, 2)
            }
        })

    }

    getOptNum(){
        if(this.optBtn.getComponent(Button).interactable == false){
            log("click wait getOptNum")
            return;
        }

        let pStr = this.phoneNum.string;
        if(pStr.length != Number(GlobalLanText.getStr("public_phonelength_str"))){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("bdphonelayer_str4"));
            return
        }  
         
        // let retM = pStr.match(/[6-9]\d{9}/)
        // if(!retM){
        //     ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("bdphoneLayer_str1"));
        //     return
        // }

        let param = []
        param.push(`phoneNumbers=${pStr}`)
        param.push(`prefix=${GlobalLanText.getStr("bdphonelayer_string3")}`)
        param.push(`machineId=${MultiPlatform.getInstance().getAndroidID()}`)
        param.push(`type=304`)

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/sm/send", param.join("&"), (err, info)=>{
            if(!err && info){
                log("getOptNum", info)
                if(info["data"] == "OK"){
                    this.showCodeAni()
                    return
                }
                ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
            }
        })

    }

    private m_timer = null;
    showCodeAni(){
      var timeTotle = 60;
      this.otText.getComponent(Label).string = timeTotle + GlobalLanText.getStr("bdphoneLayer_string1");
      this.optBtn.getComponent(Button).interactable = false;
      if(this.m_timer){
        clearInterval(this.m_timer);
        this.m_timer = null;
      }
      
      var self = this;
      this.m_timer = setInterval(()=>{
        if(self){
            timeTotle -= 1;
            self.otText.getComponent(Label).string = timeTotle + GlobalLanText.getStr("bdphoneLayer_string1");

            if(timeTotle == 0){
                self.otText.getComponent(Label).string = GlobalLanText.getStr("bdphoneLayer_string2")
                self.optBtn.getComponent(Button).interactable = true;

                if(this.m_timer){
                    clearInterval(this.m_timer);
                    this.m_timer = null;
                }
            }
        }else{
            clearInterval(this.m_timer);
            this.m_timer = null;
        }
        
      }, 1000)
    }

    // update (dt) {}
}
