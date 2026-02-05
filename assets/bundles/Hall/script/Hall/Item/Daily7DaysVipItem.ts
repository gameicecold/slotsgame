// import { _decorator, Component, instantiate, Label, log, Node } from 'cc';
// const {ccclass, property} = _decorator;

// import { AudioPlay } from "../../../../../Script/External/AudioPlay";
// import { ExternalFun } from "../../../../../Script/External/ExternalFun";
// import { sevenVipConfigItem } from "../../../../../Script/External/HallConfig";
// import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
// import { PublicDefine } from "../../../../../Script/Model/PublicDefine";
// import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

// @ccclass('Daily7DaysVipItem')

// export class Daily7DaysVipItem extends Component {

//     @property(Label)
//     lab_price: Label = null;
//     @property(Label)
//     lab_total: Label = null;

//     @property(Node)
//     labcontent: Node = null;

//     @property(Node)
//     labClone: Node = null;

//     @property(Node)
//     vNode: Node = null;
//     // LIFE-CYCLE CALLBACKS:

//     // onLoad () {}

//     start () {

//     }
//     public _data:sevenVipConfigItem = null;
//     setData(data:sevenVipConfigItem,num){
//         this._data = data;
//         var strTotal = `${GlobalLanText.getStr("daily7DaysVipItem_string1")} ${data.WillGetLowScore}`;
//         this.lab_total.string = strTotal;
//         // if(num == 0){
//         //     this.lab_total.node.color = new Color().fromHEX("#fff5ec");
//         // }else if(num == 1){
//         //     this.lab_total.node.color = new Color().fromHEX("#b2eeff");
//         // }else if(num == 2){
//         //     this.lab_total.node.color = new Color().fromHEX("#f1ecfd");
//         // }
//     }

//     setPrice(price){
//         this.lab_price.string = ""+price;
//     }
//     // setVNode(vType){
//     //     for(let i=0;i<this.vNode.childrenCount;i++){
//     //         var child = this.vNode.children[i];
//     //         child.active = i==(vType-1)?true:false;
//     //     }
//     // }

//     setDec(data:sevenVipConfigItem){
//         var labClone = instantiate(this.labClone);
//         labClone.active = true;
//         var lab_price = labClone.getChildByName("dec").getComponent(Label);
//         lab_price.string = `${GlobalLanText.getStr("daily7DaysVipItem_string2")} ${data.GetAmount} ${GlobalLanText.getStr("daily7DaysVipItem_string3")}`;
//         this.labcontent.addChild(labClone);

//         var labClone2 = instantiate(this.labClone);
//         labClone2.active = true;
//         var lab_qujian = labClone2.getChildByName("dec").getComponent(Label);
//         let qujiandec = "";
//         if(Number(data.NormalMaxScore) == Number(data.NormalMinScore)){
//             qujiandec = `${GlobalLanText.getStr("daily7DaysVipItem_string2")} ${Number(data.NormalMaxScore)} ${GlobalLanText.getStr("daily7DaysVipItem_string4")} ${data.GetTimes} ${GlobalLanText.getStr("daily7DaysVipItem_string5")}`;
//         }else{
//             qujiandec = `${GlobalLanText.getStr("daily7DaysVipItem_string2")} ${Number(data.NormalMinScore)} ${Number(data.NormalMaxScore)} ${GlobalLanText.getStr("daily7DaysVipItem_string4")} ${data.GetTimes} ${GlobalLanText.getStr("daily7DaysVipItem_string5")}`;
//         }
//         lab_qujian.string = qujiandec;
//         this.labcontent.addChild(labClone2);

//         var labClone3 = instantiate(this.labClone);
//         labClone3.active = true;
//         var lab_mistery = labClone3.getChildByName("dec").getComponent(Label);
//         lab_mistery.string = `${GlobalLanText.getStr("daily7DaysVipItem_string6")} ${data.ValidDays}${GlobalLanText.getStr("daily7DaysVipItem_string7")}`;
//         this.labcontent.addChild(labClone3);

//         if(data.Dailybonus>1){
//             var labClone4 = instantiate(this.labClone);
//             labClone4.active = true;
//             var lab_dailybonus = labClone4.getChildByName("dec").getComponent(Label);
//             lab_dailybonus.string = `${GlobalLanText.getStr("daily7DaysVipItem_string8")}${data.Dailybonus}`;
//             this.labcontent.addChild(labClone4);
//         }
//         if(data.Mysterybonus>1){
//             var labClone5 = instantiate(this.labClone);
//             labClone5.active = true;
//             var lab_dailybonus = labClone5.getChildByName("dec").getComponent(Label);
//             lab_dailybonus.string = `${GlobalLanText.getStr("daily7DaysVipItem_string9")}${data.Mysterybonus}`;
//             this.labcontent.addChild(labClone5);
//         }
//     }
//     private curItemInfo = null;
//     onClickBuy7Days(){
//         AudioPlay.getInstance().playWindowSound(1);

//         this.curItemInfo = Object.create(null);

    
//         this.curItemInfo.price = this._data.PayAmount;
//         this.curItemInfo.ConfigID = this._data.ConfigID;
//         this.curItemInfo.configtype = PublicDefine.configtype_vip7days;

//         log("onClickBuy7Days")
//         // this.curItemInfo.configtype = PublicDefine.configtype_vip7days;
//         GlobalUserItem.TDOnEvent("weekvip_"+this._data.PayAmount.toString()+"__click");

//         if(this._buyFun){
//             this._buyFun( this.curItemInfo);
//         }

//         // ExternalFun.getEventCenter().emit("MSG_ADD_VIPDETAILLAYER",this._data);
//     }

//     private _buyFun:Function = null;
//     setFunBuy(fun:Function){
//         if(!this._buyFun){
//             this._buyFun = fun;
//         }
//     }

//     // update (dt) {}
// }
