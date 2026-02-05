// // import { JZGame } from "../../../proto/hallServer";

import { _decorator, Component, Node, Button, Label, EditBox, log } from 'cc';
const {ccclass, property} = _decorator;


import { BaseFrame } from "../../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
// import { JZGame } from "../../../proto/hallServer";
import { HallDataMgr } from "../../External/HallDataMgr";
import { ZZRule } from "../../External/ZZRule";
import { CMD_Hall_Define } from "../../Head/CMD_Hall_Define";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

@ccclass('PcardLayer')


export class PcardLayer extends Component {

    @property(Node)
    modInof: Node = null;
    @property(Node)
    pcardLayer: Node = null;

    @property(Button)
    butMody: Button = null;
    @property(Button)
    butSubmit: Button = null;
    @property(Button)
    butCloseSubmit: Button = null;

    @property(Node)
    hasVef: Node = null;
    @property(Node)
    noVef: Node = null;

    @property(Label)
    namelbl: Label = null;
    @property(Label)
    panlbl: Label = null;
    @property(Label)
    datelbl: Label = null;

    @property(EditBox)
    nameEbox: EditBox = null;
    @property(EditBox)
    panEbox: EditBox = null;
    @property(EditBox)
    dateEbox: EditBox = null;



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        this.addEvent();
        ExternalFun.getEventCenter().on("KYC_Add_Result",this.onAddResult,this);
        ExternalFun.getEventCenter().on("KYC_List",this.onKYCList,this);
    }
    onAddResult(data:JZGame.KycResult){
        if(!data.ResultCode){
            this.modInof.active = false;
            this.pcardLayer.active = true;
        }
    }
    onKYCList(data){
        log("ghahe");
        //目前是重新加载一遍
        this.createBItem();
    }
    createBItem(){
        var KycInfo = HallDataMgr.getInstance().KycInfo;
        this.hasVef.active = false;
        this.noVef.active = false;
        this.namelbl.string = "";
        this.panlbl.string = "";
        this.datelbl.string = "";
        if(KycInfo&&KycInfo.userPanCardInfo.length>0){
            if(KycInfo.userPanCardInfo[0].cbAuth){
                this.hasVef.active = true;
            }else{
                this.noVef.active = true;
            }
            this.namelbl.string = KycInfo.userPanCardInfo[0].Name;
            this.panlbl.string = KycInfo.userPanCardInfo[0].PanNumber;
            this.datelbl.string = KycInfo.userPanCardInfo[0].DateofBirth;
        }else{
            this.noVef.active = true;
        }
    }

    onEnable(){
        log("hehe");
        this.createBItem();
    }

    addEvent(){
        this.butSubmit.node.on(Node.EventType.TOUCH_END, this.onClickSubmit, this);
        this.butMody.node.on(Node.EventType.TOUCH_END, this.onClickOpenSubmit, this);
        this.butCloseSubmit.node.on(Node.EventType.TOUCH_END, this.onClickCloseSubmit, this);
    }

    onClickOpenSubmit(){
        this.modInof.active = true;
        this.pcardLayer.active = false;
    }
    onClickCloseSubmit(){
        this.modInof.active = false;
        this.pcardLayer.active = true;
    }
    onClickSubmit(){
        // var name = this.nameEbox.string.trim();
        // var pan = this.panEbox.string.trim();
        // var date = this.dateEbox.string.trim();

        // var checkName = ZZRule.bNumberCase(name);
        // var checkpan = ZZRule.bOnlyNumber(pan);
        // // var checkdate = ZZRule.bOnlyNumber(date);
        // if(!checkName){
        //     ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("pcardLayer_str1"));
        //     return;
        // }else if(!checkpan){
        //     ExternalFun.getToastLayer().showToast(1.5,GlobalLanText.getStr("pcardLayer_str2"));
        //     return;
        // }
        // // else if(!checkdate){
        // //     ExternalFun.getToastLayer().showToast(1.5,"");
        // //     return;
        // // }

        // var utype = JZGame.KycType.PANCODE;
        // var ID = HallDataMgr.getInstance().KycInfo.userPanCardInfo[0].ID;
        // var map = Object.create(null);
        // map.bindid = ID.toString();
        // map.pancode = pan;
        // map.fullname = name;
        // map.birthday = date;
        // let KycBind = {
        //     bindType: utype,
        //     action: JZGame.ActionTpye.UPDATE,
        //     UserID:  GlobalUserItem.dwUserID,
        //     package: GlobalUserItem.androidpackageName,
        //     channel: GlobalUserItem.channelCode,
        //     checked:false,
        //     kv: map,
        //     // KycType:JZGame.KycType.BANK,
        // }
        
        // let msg = JZGame.KycBind.create(KycBind);
        // let buffer = JZGame.KycBind.encode(msg).finish();//编码
        // //Uint8Array 转 ArrayBuffer
        // let data = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
        // BaseFrame.getInstance().SendData2(CMD_Hall_Define.MDM_LOGIC_LOGON, CMD_Hall_Define.SUB_BIND_THIRDPART, data, data.byteLength);
        
    }

    // update (dt) {}
}
