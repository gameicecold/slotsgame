// import { _decorator, Component, Label } from 'cc';
// const {ccclass, property} = _decorator;

// import { sevenVipConfigItem, sevenDaysSignItem } from "../../../../../Script/External/HallConfig";
// import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

// @ccclass('VipInfoItem')

// export class VipInfoItem extends Component {

//     @property(Label)
//     labGainNum: Label = null;

//     @property(Label)
//     labDayNum: Label = null;
//     // @property(Sprite)
//     // icon: Sprite = null;
//     // @property(Sprite)
//     // gold_spr: Sprite = null;

//     // LIFE-CYCLE CALLBACKS:

//     // onLoad () {}

//     start () {

//     }

//     public _data:sevenVipConfigItem = null;
//     setData(data:sevenVipConfigItem,signData:sevenDaysSignItem){
//         this._data = data;
//         var strId = "";
//         if(Number(data.NormalMaxScore) == Number(data.NormalMinScore)){
//             strId = ""+Number(data.NormalMaxScore);
//         }
//         if(this._index == 7){
//             this.labGainNum.string = "";
//         }else{
//             this.labGainNum.string = strId;
//         }
        
//     }
//     private _index = 0;
//     setIndex(num){
//         this._index = num;
//         this.labDayNum.string = GlobalLanText.getStr("vipInfoItem_string1")+num;
//     }

//     // update (dt) {}
// }
