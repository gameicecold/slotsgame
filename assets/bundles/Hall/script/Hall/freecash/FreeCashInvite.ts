// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, Node, ProgressBar, RichText } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

@ccclass('FreeCashInvite')
export default class FreeCashInvite extends Component {

    @property(Label)
    lbInfo1: Label = null;

    @property(Label)
    lbInfo2: Label = null;

    @property(Label)
    codelb: Label = null;

    @property(Node)
    copyBtn: Node = null;

    @property(Node)
    close_btn: Node = null;

    @property(ProgressBar)
    awardPercent:ProgressBar = null

    @property(RichText)
    retRichText:RichText = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        this.lbInfo1.string = GlobalLanText.getStr("freeCashInvite_uiStr1")
        this.lbInfo2.string = GlobalLanText.getStr("freeCashInvite_uiStr2")
        this.copyBtn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.close_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
    }

    initInviteData(data){
        if(data.userCode){
            this.codelb.string = data.userCode
        }
        
        let lCash = 200 - data.grandTotal

        let str = `<color=#C57341>${GlobalLanText.getStr("freeCashInvite_string1")}<color=#E50505> ${GlobalUserItem.getCurrentTagStr() + lCash.toFixed(2)} <color=#C57341>${GlobalLanText.getStr("freeCashInvite_string2")}<color=#E50505>${GlobalLanText.getStr("freeCashInvite_string3")}200.</color>`
        this.retRichText.string = str;

        this.awardPercent.progress = data.grandTotal/200;

    }

    getShareLink(){
        return "https://6.6-c.cc/?d=" + GlobalUserItem.dwGameID;
    }

    btnCallback(event){
        let tg = event.target
        if(tg == this.copyBtn){

            AudioPlay.getInstance().playWindowSound(1);
            //复制到剪切板
            MultiPlatform.getInstance().copyToClipboard(this.getShareLink())
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("freeCashInvite_str1"));

        }else if(tg == this.close_btn){
            this.node.active = false;
        }
    }
    // update (dt) {}
}
