import { _decorator, Component, Label, log, Sprite } from 'cc';
const {ccclass, property} = _decorator;

import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";

@ccclass('WeekItem')

export class WeekItem extends Component {

    @property(Label)
    lab_extra: Label = null;
    @property(Label)
    lab_price: Label = null;
    @property(Label)
    lab_amount: Label = null;
    @property(Sprite)
    selectIcon: Sprite = null;


    private selectFun:Function = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

    }
    private _data = null;
    setData(data){
        this._data = data;
        this.node["ConfigID"] = this._data.ConfigID;
    }
    getshopData(){
        return this._data;
    }   

    setPrice(price){
        this.lab_price.string = GlobalUserItem.getCurrentTagStr()+price;
    }
    setAmount(onceAmount,times){
        this.lab_amount.string = `${GlobalUserItem.getCurrentTagStr()}${onceAmount} ${GlobalLanText.getStr("weekItem_string1")} ${times}${GlobalLanText.getStr("weekItem_string2")}${GlobalUserItem.getCurrentTagStr()}${onceAmount*times}`;
    }
    setSelect(isSelect){
        this.selectIcon.node.active = isSelect;
    }

    setSelectFun(fun){
        this.selectFun = fun;
    }

    onClickSelect(){
        log("onClickSelect");
        if(this.selectFun){
            this.selectFun(this.node);
        }
    }
    // update (dt) {}
}
