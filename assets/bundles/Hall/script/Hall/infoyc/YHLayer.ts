
import { _decorator, Component, Node, Button, instantiate, log, Vec2, Vec3, v3 } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { HallDataMgr } from "../../External/HallDataMgr";
import { yhitem } from "./yhitem";

@ccclass('YHLayer')

export class YHLayer extends Component {

    @property(Node)
    bk: Node = null;
    @property(Node)
    nobk: Node = null;
    @property(Node)
    content: Node = null;
    @property(Node)
    ylitem: Node = null;
    @property(Node)
    yhLayer: Node = null;

    @property(Button)
    butbaccount: Button = null;




    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        this.addEvent();
        ExternalFun.getEventCenter().on("KYC_List",this.onKYCList,this);
        ExternalFun.getEventCenter().on("KYC_Add_Result",this.onAddResult,this);
    }

    onKYCList(data){
        log("ghahe");
        //目前是重新加载一遍
        this.createBItem();
        this.initBK();
    }

    onAddResult(data:JZGame.KycResult){
        if(!data.ResultCode){
            this.yhLayer.active = false;
        }
    }

    onEnable(){
        var KycInfo = HallDataMgr.getInstance().KycInfo;
        if(KycInfo&&(KycInfo.userBankInfo.length>0||KycInfo.userUPIInfo.length>0)){
            this.createBItem();
        }
        this.initBK();
    }

    initBK(){
        this.bk.active = false;
        this.nobk.active = false;
        var KycInfo = HallDataMgr.getInstance().KycInfo;
        if(KycInfo&&(KycInfo.userBankInfo.length>0||KycInfo.userUPIInfo.length>0)){
            this.bk.active = true;
        }else{
            this.nobk.active = true;
        }
    }

    createBItem(){
        this.content.removeAllChildren();
        var KycInfo = HallDataMgr.getInstance().KycInfo;
        var userBankInfo = KycInfo.userBankInfo;
        var userUPIInfo = KycInfo.userUPIInfo;
        this.initBankItem(userBankInfo);
        this.initUPIItem(userUPIInfo);
    }

    initBankItem(list){
        for(let i=0;i<list.length;i++){
            var info = list[i];
            var pre = instantiate(this.ylitem);
            pre.active = true;
            pre.setPosition(v3(0,0,0));
            this.content.addChild(pre);
            var sp = pre.getComponent(yhitem);
            sp.setType(JZGame.KycType.BANK);
            sp.initData(info);
        }
    }

    initUPIItem(list){
        for(let i=0;i<list.length;i++){
            var info = list[i];
            var pre = instantiate(this.ylitem);
            pre.active = true;
            pre.setPosition(v3(0,0,0));
            this.content.addChild(pre);
            var sp = pre.getComponent(yhitem);
            sp.setType(JZGame.KycType.UPI);
            sp.initData(info);
        }
    }

    addEvent(){
        this.butbaccount.node.on(Node.EventType.TOUCH_END, this.onClickOaccunt, this);
    }

    onClickOaccunt(){
        this.yhLayer.active = true;
    }



    // update (dt) {}
}
