import { _decorator, Component, Node, ScrollView, Button, EditBox, Label, Prefab, instantiate, v3, log, sys, UITransform, size, Layout, Sprite } from 'cc';
const { ccclass, property } = _decorator;

// import { publicDecrypt } from "crypto";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('shopModifyNodeLayer')
export class shopModifyNodeLayer extends Component {
    @property(Node)
    btn_okay:Node | null = null;
    @property(Node)
    btn_close:Node | null = null;
    @property(EditBox)
    edit_box_nome:EditBox | null = null
    @property(EditBox)
    edit_box_cpf:EditBox | null = null

    onLoad(){
     
    }
    start() {
        this.addEvent();
        this.initData();
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
        AudioPlay.getInstance().stopEffect1()
    }
   // 初始化 事件
    addEvent() {
        this.btn_close.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.btn_okay.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
    }
    initData(){
        if(GlobalUserItem.shopModifyCPFInfo != null){
            this.edit_box_nome.string = ""+GlobalUserItem.shopModifyCPFInfo.name
            this.edit_box_cpf.string = ""+GlobalUserItem.shopModifyCPFInfo.cPF
        }
    }
    btnCallBack(event){
        let tag = event.target
        if(tag == this.btn_close){
            this.node.removeFromParent()
        }else if(tag == this.btn_okay){
            this.dealUserBindInfo()
        }
    }
    dealUserBindInfo(){
        let nomeText = this.edit_box_nome.string;
        let cpfText = this.edit_box_cpf.string;
        if(nomeText == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shopModifyNode_str1"));
            return
        }
        if(cpfText == ""){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shopModifyNode_str2"));
            return
        }
        if(cpfText.length != 11){
            //长度不对
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shopModifyNode_str3"));
            return
        }
        if(this.isNumber(cpfText) == false){
            //不为全数字
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shopModifyNode_str4"));
            return
        }
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("userEmail=" + "")
        params.push("userName=" + nomeText)
        params.push("userPhone=" + "")
        params.push("CPF=" +cpfText)

        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain +"/pay/bindUserInfo", params.join("&"),(err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && info){
                if(info.code == 200){
                    this.node.removeFromParent()
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shopModifyNode_str5"));
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("shopModifyNode_str6"));
                }
            }
        } )
    }
    // 判断是不是都是数字
    isNumber(str) {
        var numRegexp = /[0-9]/g;
        for (let i = 0; i < str.length; i++) {
            var numberStr = str[i].match(numRegexp);
            if (numberStr == null) { // 包含数字
                return false;
            }
        }
        return true;
    }
}
   
