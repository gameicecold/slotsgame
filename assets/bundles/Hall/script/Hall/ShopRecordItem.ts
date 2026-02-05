// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, Node, Sprite, sys } from 'cc';
const {ccclass, property} = _decorator;

import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { ExternalFun } from '../../../../Script/External/ExternalFun';

@ccclass('ShopRecordItem')
export default class ShopRecordItem extends Component {
   
    @property(Label)
    ramount: Label | null = null;
    @property(Label)
    rorderId: Label | null = null;
    @property(Label)
    rorderStatus: Label | null = null;
    @property(Label)
    rtime1: Label | null = null;
    @property(Label)
    rtime2: Label | null = null;
    @property(Label)
    rpaytype: Label | null = null;
    @property(Node)
    btn_help: Node | null = null;
    @property(Node)
    btn_change: Node | null = null;
    @property(Label)
    lbInfo_1: Label | null = null;
    @property(Label)
    lbInfo_2: Label | null = null;
   // LIFE-CYCLE CALLBACKS:
    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start () {
      
        this.initLanguage()
        this.btn_help.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.btn_change.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
    }

    initLanguage(){
    
    }
    initRemote(){
        ExternalFun.delayDisplayWindow(this.node,"ShopRecordItem")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_recordorder = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/recordorder/" 
        //
        let url_1 =  url_recordorder+"btn_change.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.btn_change.getComponent(Sprite))
        //
        let url_2 = url_recordorder+"btn_help.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.btn_help.getComponent(Sprite)) // 
    }
    private m_info = null;
    initRecordInfo(info){
        this.lbInfo_1.string = GlobalLanText.getStr("shopRecordItem_uiStr1")
        this.lbInfo_2.string = GlobalLanText.getStr("shopRecordItem_uiStr2")
       
        this.ramount.string = GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(info.price))
       
        this.rorderStatus.string = info.state == 2 ? GlobalLanText.getStr("shopRecordItem_string1"):GlobalLanText.getStr("shopRecordItem_string2");
        this.rorderId.string = info.orderNo + ""
        this.rpaytype.string = this.getPayStr(info.payType);

        var curTime = new Date(info.createTime); // 获取当前时间
       // 将时间戳转换为小时:分钟格式
        var hours = curTime.getHours();
        var minutes = curTime.getMinutes();
        var ampm = hours >= 12 ? GlobalLanText.getStr("shopRecordItem_string4") : GlobalLanText.getStr("shopRecordItem_string5");

        hours = hours % 12;
        hours = hours ? hours : 12; // 将午夜0时转换为12时

        this.rtime1.string = hours + ':' + (minutes < 10 ? '0' : '') + minutes + ampm;

        var day = curTime.getDate(); // 获取当前日期的天数
        var monthIndex = curTime.getMonth(); // 获取当前日期的月份（返回的值范围是0-11）
       // var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var months = GlobalLanText.getStr("shopRecordItem_string3");
        var month = months[monthIndex]; // 使用月份数组获取月份的简写
        this.rtime2.string = day + ' ' + month;

        if(info.state == 2){
            this.btn_help.active = false;
            this.btn_change.active = false;
        }else{
            this.btn_help.active = info.node == "0"
            this.btn_change.active = info.node != "0"
        }

        this.m_info = info;
    }
    getPayStr(pt):string{
        let defStr = GlobalLanText.getStr("shopRecordItem_string6") //"Inpay"
        if(pt == 5){
            defStr = GlobalLanText.getStr("shopRecordItem_string7")//"PayU"
        }else if(pt == 15 || pt == 51){
            defStr = GlobalLanText.getStr("shopRecordItem_string6")//"InPay"
        }else if(pt == 17){
            defStr = GlobalLanText.getStr("shopRecordItem_string8")//"UPI"
        }else if(pt == 12){
            defStr = GlobalLanText.getStr("shopRecordItem_string9")//"PayTm"
        }else{
            defStr = GlobalLanText.getStr("shopRecordItem_string8")//"UPI"
        }

        return defStr
    }
    btnCallBack(event){
        let tg = event.target
       // if(tg == this.btn_help){

       // }else if(tg == this.btn_change){

       // }
       // open a url
       // GlobalUserItem.hallMainInfo.contact.email
        sys.openURL(GlobalUserItem.hallMainInfo.contact.email)
    }
   // update (dt) {}
}
