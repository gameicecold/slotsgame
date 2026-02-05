// import { _decorator, assetManager, Component, Label, Sprite, v3 } from 'cc';
// const {ccclass, property} = _decorator;

// import { ExternalFun } from "../../../../../Script/External/ExternalFun";
// import { sevenVipConfigItem, sevenDaysSignItem } from "../../../../../Script/External/HallConfig";
// import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

// @ccclass('VipDailySignItem')


// export class VipDailySignItem extends Component {

//     @property(Label)
//     labBase: Label = null;

//     @property(Label)
//     labDayNum: Label = null;
//     @property(Sprite)
//     icon: Sprite = null;
//     @property(Sprite)
//     gold_spr: Sprite = null;

//     // LIFE-CYCLE CALLBACKS:

//     // onLoad () {}

//     start () {

//     }

//     public _data:sevenVipConfigItem = null;
//     setData(data:sevenVipConfigItem,signData:sevenDaysSignItem){
//         this._data = data;
//         this.setIcon(signData.TypeID,signData.BoxLevel);
//         var strId = "";
//         if(signData.TypeID == 0){
//             strId = GlobalLanText.getStr("vipDailySignItem_string1")+data.Dailybonus;
//         }else{
//             strId = GlobalLanText.getStr("vipDailySignItem_string1")+data.Mysterybonus;
//         }
//         this.labBase.string = strId;
//     }

//     setIndex(num){
//         this.labDayNum.string = GlobalLanText.getStr("vipDailySignItem_string2")+num;
//     }

//     setLabs(cbType,min,max,decv1,decv2,decv3){
//         if(cbType == 0){
//             this.labDayNum.string = `${min}`;
//         }else{
//             // this.lab_dec.string = `${min}-${max}`;
//             this.labDayNum.string = "";
//         }
        
//     }
    

//     //type普通和盲盒，Level盲盒等级
//     setIcon(cbType,Level){
//         if(cbType == 0){
//             this.gold_spr.node.active = true;
//             this.icon.node.active =false;
//         }else{
//             this.gold_spr.node.active = false;
//             this.icon.node.active =true;
//             this.icon.node.setScale(v3(0.6,0.6,1)); 
//             var openType = 1;
//             var levelName = `sign_level_${Level}_${openType}`;
//             var sprName = "Client/Hall/Sign30days/"+levelName;
//             let bundle = assetManager.getBundle('Hall');
//             var spriteFrame = ExternalFun.getSingleSpriteFrame(sprName,bundle);
//             this.icon.spriteFrame = spriteFrame;
//         }
//     }

//     // update (dt) {}
// }
