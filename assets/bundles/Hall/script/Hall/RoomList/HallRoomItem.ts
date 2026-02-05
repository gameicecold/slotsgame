// /*林怡写*/

import { _decorator, Component, Label, Button, Node, v3, Sprite } from 'cc';
const { ccclass, property } = _decorator;

import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../../Script/Model/PublicDefine";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";
@ccclass('HallRoomItem')

export class HallRoomItem extends Component {

    @property(Label)
    lab_max: Label = null;
    @property(Label)
    lab_boot: Label = null;
    @property(Label)
    lab_Min: Label = null;
    @property(Label)
    lab_MaxChaal: Label = null;
    @property(Label)
    lab_MaxPot: Label = null;

    @property(Label)
    lab_ActiveNum: Label = null;

    @property(Button)
    btnPlay: Button = null;
    @property(Button)
    btnPlay_recharge: Button = null;

    // 匹配标志
    @property(Node)
    tagBg: Node = null;

    onLoad(){
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start() {
        this.addEvents();
    }

    initRemote(){
       // ExternalFun.delayDisplayWindow(this.node)
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/" 
        let url_NewRoomlist = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/NewRoomlist/" 
        //
        let url_1 =  url_NewRoomlist+"btn_join.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.btnPlay.getComponent(Sprite))
        let url_2 =  url_NewRoomlist+"btn_addcash.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.btnPlay_recharge.getComponent(Sprite))
    }
    private addEvents() {
        // 充值按钮监听
        this.btnPlay_recharge.node.on(Node.EventType.TOUCH_END, this.onShop, this);;
    }

    // 充值按钮实现
    onShop() {
        ExternalFun.getEventCenter().emit("addCashLayer");
    }

    private _newInfo = null;
    setInfo(info) {
       
        this._newInfo = info;
        this.setBoot(info["lCellScore"] / 100);

        this.setMinNew(info["minEnterScore"], info["maxEnterScore"]);
        this.setActiveNum(info["onLineCount"]);

        this.setIcon();
    }

    public updatePos(titleposlist) {
        var arr = [this.lab_boot, this.lab_Min, this.lab_ActiveNum];

        for (let i = 0; i < arr.length; i++) {
            var node: Node = arr[i].node;
            //node.x = titleposlist[i];
            node.setPosition(v3(titleposlist[i],node.position.y,0))
        }
        var length = titleposlist.length;
        //this.btnPlay.node.x = titleposlist[length - 1]; 
        this.btnPlay.node.setPosition(v3(titleposlist[length - 1],this.btnPlay.node.position.y,0))
        //this.btnPlay_recharge.node.x = titleposlist[length - 1]; 
        this.btnPlay_recharge.node.setPosition(v3(titleposlist[length - 1],this.btnPlay_recharge.node.position.y,0))
    }

    public setBoot(num) {
        if (GlobalUserItem.bGGcheck) {
            this.lab_boot.string = num +  GlobalLanText.getStr("hallRoomItem_string1");
        } else {
            this.lab_boot.string = GlobalUserItem.getCurrentTagStr() + num;
        }
    }

    public setMinNew(minEntr, MaxEntr) {
        // 设置进入条件
        let str = minEntr / 100 + "-" + ((MaxEntr != 0) && MaxEntr / 100 ||  GlobalLanText.getStr("hallRoomItem_string2"))
        this.lab_Min.string = "" + str;
        // 设置匹配标志显示情况
        let the0 = minEntr / 100;
        let the1 = MaxEntr / 100;
        var go = GlobalUserItem.lUserScore;
        if (go >= the0) {
            if (the1 == 0) {
                this.tagBg.active = true;
            } else {
                //不是无限则要<最大值
                if (go <= the1) {
                    this.tagBg.active = true;
                } else {
                    this.tagBg.active = false;
                }
            }
        } else {
            this.tagBg.active = false;
        }
    }

    public setActiveNum(num) {
        this.lab_ActiveNum.string = num;
    }

    public setIcon() {
        if (GlobalUserItem.bGGcheck) {

        } else {

            var lEnterScore = this._newInfo.minEnterScore / 100;
            var lMaxEnterScore = this._newInfo.maxEnterScore / 100;

            if (!GlobalUserItem.bGGcheck) {

                if (GlobalUserItem.lUserScore > lMaxEnterScore && lMaxEnterScore != 0) {
                    this.btnPlay.interactable = false;
                    this.btnPlay.node.getChildByName("ani").active = false;
                    this.btnPlay_recharge.node.active = false;
                } else {
                    if (GlobalUserItem.lUserScore >= lEnterScore) {
                        this.btnPlay.node.active = true;
                        this.btnPlay_recharge.node.active = false;
                    } else {
                        this.btnPlay.node.active = false;
                        this.btnPlay_recharge.node.active = true;
                    }
                }

            } else {
                this.btnPlay.node.active = true;
                this.btnPlay_recharge.node.active = false;
            }
        }

    }
}
