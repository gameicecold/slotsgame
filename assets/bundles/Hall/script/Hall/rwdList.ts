import { _decorator, Component, Node, Button, instantiate, log } from 'cc';
const { ccclass, property } = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HallDataMgr } from "../External/HallDataMgr";
// import { CMD_TurnTableInfoResult, tagRoundCofigItemNew, turntableInfo } from "../Head/CMD_HallFrame";
import { rwdLItem } from "./rwdLItem";

@ccclass('rwdList')
export class rwdList extends Component {
    @property(Node)
    seritiem: Node | null = null;
    @property(Node)
    cprent: Node | null = null;
    @property(Button)
    bscgb: Button | null = null;
//    // onLoad () {}
    start() {
        this.bscgb.node.on(Node.EventType.TOUCH_END, this.cickgb, this);
    }
    createList(data) {
       // data.GiveARound
       // data.GiveBRound
       // data.GiveCashBack
       // data.GiveScore
        this.cprent.removeAllChildren();
        if (data.GiveScore > 0) {
            let opre = instantiate(this.seritiem);
            opre.active = true;
            this.cprent.addChild(opre);
            let prsp = opre.getComponent(rwdLItem);
            prsp.intData(data.GiveScore, 1);
        }
       // if(data.GiveCashBack>0){
       //     let opre = instantiate(this.seritiem);
       //     opre.active = true;
       //     this.cprent.addChild(opre);
       //     let prsp = opre.getComponent(rwdLItem);
       //     prsp.intData(data.GiveCashBack,2);
       // }
       // if(data.GiveARound>0){
       //     let opre = instantiate(this.seritiem);
       //     opre.active = true;
       //     this.cprent.addChild(opre);
       //     let prsp = opre.getComponent(rwdLItem);
       //     prsp.intData(data.GiveARound,3);
       // }
       // if(data.GiveBRound>0){
       //     let opre = instantiate(this.seritiem);
       //     opre.active = true;
       //     this.cprent.addChild(opre);
       //     let prsp = opre.getComponent(rwdLItem);
       //     prsp.intData(data.GiveBRound,4);
       // }
       // if(data.GiveAmount>0){
       //     let opre = instantiate(this.seritiem);
       //     opre.active = true;
       //     this.cprent.addChild(opre);
       //     let prsp = opre.getComponent(rwdLItem);
       //     prsp.intData(data.GiveAmount,5);
       // }
       // if(data.GiveInsure>0){
       //     let opre = instantiate(this.seritiem);
       //     opre.active = true;
       //     this.cprent.addChild(opre);
       //     let prsp = opre.getComponent(rwdLItem);
       //     prsp.intData(data.GiveInsure,1);
       // }
    }
    cickgb() {

    //    // 初始化 转盘 数据
    //     let param = "dynamicPassword=" + GlobalUserItem.szDynamicPass + "&userId=" + GlobalUserItem.dwUserID;
    //     let httphdUrl = PublicDefine.MAIN_URL_HEAD + "turntable/info";
    //     HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, param, (err, data) => {
    //         log(data)
    //         if (data.code == 200) {

    //             // 获取 转盘奖励
    //             let list: Array<tagRoundCofigItemNew> = [];
    //             data.data.awards.forEach(zhi => {
    //                 const roitem = new tagRoundCofigItemNew();
    //                 roitem.AreaID = zhi.sort;
    //                 roitem.bonus = zhi.bonus;
    //                 roitem.cash = zhi.cash;
    //                 list.push(roitem);
    //             })
    //             // 显示转盘奖励
    //             HallDataMgr.getInstance().curRondListNew = list

    //             let rdata: CMD_TurnTableInfoResult = new CMD_TurnTableInfoResult();
    //             rdata.PayAmount = 500
    //             rdata.NeedRecharge = 500
    //             HallDataMgr.getInstance().RtableInfo = rdata

    //             // 信息
    //             let turntableInfoData = new turntableInfo()
    //             turntableInfoData.awardType = data.data.awardType
    //             turntableInfoData.lottery = data.data.lottery
    //             turntableInfoData.valid = data.data.valid
    //             HallDataMgr.getInstance().turntableData = turntableInfoData

    //             ExternalFun.getEventCenter().emit("UPDATE_DaZhuan");
    //         }
    //     })

    //     this.node.removeFromParent();
    }
    private _fun = null;
    setFun(fun) {
        this._fun = fun;
    }
   // update (dt) {}
}
