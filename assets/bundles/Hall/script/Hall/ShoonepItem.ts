import { _decorator, Component, Label, Sprite, Node, assetManager, SpriteFrame } from 'cc';
const { ccclass, property } = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import GameTool from "../../../../Script/Game/GameTool";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';
// import { tagRechargeConfig } from "../Head/CMD_HallFrame";

@ccclass('ShoonepItem')
export class ShoonepItem extends Component {

    @property(Label)
    pricelb: Label | null = null;
    @property(Label)
    lblamt: Label | null = null;
    @property(Label)
    oldAmountlb: Label | null = null;
    @property(Label)
    ratela: Label | null = null;
    // @property(Sprite)
    // fulicon: Sprite | null = null;
    // @property(Sprite)
    // jzselspr: Sprite | null = null;
    @property(Node)
    price_bg: Node | null = null;
    private selectFun: Function = null;
    private _data = null;
    private isSelect = false;
    start() {

    }

    private _shopData = null;
    setData(data, index) {
        this._shopData = data;
        // 显示价格
        this.setPrice(data.price);

        // 显示总获得
        // var mount = data.cbPrice + data.NormalGive;
        this.lblamt.string = ExternalFun.formatNumber(Number(data.oldPrice))

        this.oldAmountlb.string = GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(data.price))

        if (data.giftRatio == 0) {
            this.ratela.node.parent.active = false;
            this.oldAmountlb.node.active = false
        } else {
            this.ratela.node.parent.active = true;
            this.ratela.string = `+${data.giftRatio}%`;
        }

        //设置icon图片
        //if(GlobalLanText.getLoadRemoteSwitch()){
        //this.initRemote(index)
        //}else{
        // let bundle = assetManager.getBundle('Hall');
        // let spPath = "images/gdHall/hall_shop/shopicon"
        // var sprframe = ExternalFun.getAtlasSpriteFrame(spPath, `jinbi${index}`, bundle);
        // this.price_bg.getComponent(Sprite).spriteFrame = sprframe;
        //}
    }

    setGoodsPic(sp:SpriteFrame){
        this.price_bg.getComponent(Sprite).spriteFrame = sp;
    }

    initRemote(index) {
        // let url_hall_shop = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/hall_shop/"
        // let url_1 = url_hall_shop+"jinbi"+index+".png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.price_bg.getComponent(Sprite)) 
    }
    getspData() {
        return this._shopData;
    }
    ////////////////////////////////////
    private _shopData2 = null
    // setData2(data, index) {
    //     this._shopData2 = data;
    //     this.setPrice(data.Price);
    //     let bundle = assetManager.getBundle('Hall');
    //     var idx = index > 5 ? 5 : index;
    //     var idname = "gbodiopI_" + idx;
    //     var sprframe = ExternalFun.getSingleSpriteFrame("badiIcon/sbodihop/" + idname, bundle)
    //     this.fulicon.spriteFrame = sprframe;
    //     var mount = data.Amount;
    //     this.lblamt.string = "" + mount;
    // }

    getspData2() {
        return this._shopData2;
    }
    ///////////////////
    setPrice(price) {
        this.pricelb.string = GlobalLanText.getStr("public_coin_str") + ExternalFun.formatNumber(Number(price))
    }
    public setSelectFun(fun) {
        this.selectFun = fun;
    }
    // 选中效果
    public setSelect(isSelect) {
        // this.isSelect = isSelect;
        // this.jzselspr.node.active = isSelect;
    }
    onClickSelect() {
        AudioPlay.getInstance().playWindowSound(1);
        if (this.selectFun) {
            this.selectFun(this.node);
        }
    }

    // update (dt) {}
}

