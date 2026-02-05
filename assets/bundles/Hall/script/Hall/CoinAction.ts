// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Node, Label, log, v3, assetManager, instantiate, Sprite, tween, UITransform, UIOpacity, SpriteAtlas, Tween } from 'cc';
const { ccclass, property } = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';

@ccclass('CoinAction')

export default class CoinAction extends Component {

    @property(Node)
    endpos: Node = null;

    @property(Node)
    startpos: Node = null;

    @property(Label)
    coin_num: Label = null;

    @property(Node)
    coin_temp: Node = null;

    @property(Node)
    end_coin: Node = null;

    @property(Node)
    end_light: Node = null;

    @property(SpriteAtlas)
    coinAniPic:SpriteAtlas = null;

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        // if (GlobalLanText.getLoadRemoteSwitch()) {
        //     this.initRemote()
        //     this.initRemoteAni(this.coin_temp, 0)
        // }
    }

    public delTime = 1 / 60;
    private m_coinaniPath = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/coinani/gold_ani";
    start() {
        this.initNode()
    }
    initNode() {
        log("[CoinAction] start")
        tween(this.node)
            .delay(this.delTime)
            .call(() => {
                this.startAni()
            })
            .start()
    }
    initRemoteAni(node, index) {
        ExternalFun.getInstance().loadRemotePlist(this.m_coinaniPath, node, `gold_${index + 1}`);
    }
    initRemote() {
        let url_coin_ani = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/coin_ani/"
        let url_1 = url_coin_ani + "coin_action_icon.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, this.end_coin.getComponent(Sprite))
        //
        let url_2 = url_coin_ani + "coin_action_icon.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, this.startpos.getChildByName("coin_action_icon").getComponent(Sprite))
    }
    private coinNum = 0;
    setLbNum(str) {
        this.coin_num.string = "+" + str
        this.coinNum = Number(str);
        if(this.coinNum <= 0){
            this.coin_num.node.active = false;
        }
    }

    setStartPos(wdPos) {
        log("[setStartPos] wdPos", wdPos)
        // let tp = v3(this.startpos.parent.getComponent(UITransform).convertToNodeSpaceAR(wdPos))
        let tp = v3(0)

        tween(this.startpos)
            .delay(this.delTime)
            .call(() => {
                // need delay
                this.startpos.parent.getComponent(UITransform).convertToNodeSpaceAR(wdPos, tp)
                log("[setStartPos] tp", tp)
                this.startpos.position = tp;
            })
            .start()
    }

    private m_endPos = v3(0, 0, 0);
    setEndPos(ePos) {
        log("[setEndPos] ePos", ePos)
        // this.m_endPos = ePos;
        this.coin_num.node.active = false
        tween(this.endpos)
            .delay(this.delTime)
            .call(() => {
                let tp = v3(0, 0, 0)
                this.endpos.parent.getComponent(UITransform).convertToNodeSpaceAR(ePos, tp)
                log("[setEndPos] wdPos", tp)
                this.endpos.position = tp;
                // this.endpos.setPosition(tp)
                if(this.coinNum > 0){
                    this.coin_num.node.active = true;
                    let numPos = v3(this.coin_num.node.parent.getComponent(UITransform).convertToNodeSpaceAR(ePos))
                    this.coin_num.node.setPosition(v3(numPos.x + 80, numPos.y - 20))
                }

                this.startpos.getComponent(UITransform).convertToNodeSpaceAR(ePos, this.m_endPos)
            })
            .start()

    }

    startAni() {
        log("[startAni]")
        this.coinAni();

        this.showEndlightAni();
    }
    // 复制 6个coin to end pos
    private m_posX = 50;
    private m_posY = 50;
    coinAni() {
        log("[coin action3]")
        var lEndPos = this.m_endPos;

        var coinNodeArr = []
        let coinAniPath = "images/gdHall/coinani/gold_ani"
        let bd = assetManager.getBundle('Hall');
        let MAX_COIN = 6

        for (var index = 0; index < MAX_COIN; index++) {
            var tc = instantiate(this.coin_temp);
            tc.active = true;
            // only 9
            if (GlobalLanText.getLoadRemoteSwitch()) {
                ExternalFun.getInstance().loadRemotePlist(this.m_coinaniPath, tc, `gold_${index + 1}`);
            } else {
                // let spf = ExternalFun.getAtlasSpriteFrame(coinAniPath, `gold_${index + 1}`, bd);

                tc.getComponent(Sprite).spriteFrame = this.coinAniPic.getSpriteFrame(`gold_${index + 1}`);

            }
            let pos = v3(Math.random() * this.m_posX - this.m_posX * .5, Math.random() * this.m_posY - this.m_posY * .5);
            // tc.position = pos
            tc.setPosition(pos)
            tc.setScale(.1, .1, .1);
            tc.getComponent(UIOpacity).opacity = 10;
            this.startpos.addChild(tc)

            this.runCoinRepAni(tc);

            coinNodeArr.push(tc)
            // play ani
            tween(tc)
                .delay(index * .1)
            tween(tc.getComponent(UIOpacity))
                .delay(index * .1)
                .to(.5, { opacity: 255 })
                .start()

            tween(tc)
                .delay(index * .1)
            tween(tc)
                .to(.5, { scale: v3(1, 1, 1) })
                .to(.5, { position: lEndPos })
                .call(() => {
                    // other ani
                    log("[coinAni] tc", index)
                    // tc.active = false;
                    for (let idx = 0; idx < coinNodeArr.length; idx++) {
                        Tween.stopAllByTarget(coinNodeArr[idx]);
                        coinNodeArr[idx].active = false;
                    }

                    this.showEndCoinAni();
                })
                .start()
        }
    }
    runCoinRepAni(nd: Node) {
        var coinAniPath = "images/gdHall/coinani/gold_ani"

        var bd = assetManager.getBundle('Hall');
        var iidx = 1;
        let ani = tween()
            .delay(.02)
            .call(() => {
                if(GlobalLanText.getLoadRemoteSwitch()){
                    ExternalFun.getInstance().loadRemotePlist(this.m_coinaniPath, nd, `gold_${iidx}`);
                }else{
                    // let spf = ExternalFun.getAtlasSpriteFrame(coinAniPath, `gold_${iidx}`, bd);
                    nd.getComponent(Sprite).spriteFrame = this.coinAniPic.getSpriteFrame(`gold_${iidx}`);
                }

                iidx++;
                if (iidx > 9) {
                    iidx = 1;
                }
            })
        tween(nd).repeatForever(ani).start()
    }

    showEndCoinAni() {
        tween(this.end_coin)
            .to(.05, { scale: v3(1.2, 1.2, 1.2) })
            .to(.05, { scale: v3(1, 1, 1) })
            .start()
    }

    showEndlightAni() {
        var nWaitTime = 1;

        this.endpos.setScale(v3(.1, .1, .1))
        this.endpos.getComponent(UIOpacity).opacity = 0;

        tween(this.endpos.getComponent(UIOpacity))
            .to(.5, { opacity: 255 })
            .delay(nWaitTime)
            .to(.5, { opacity: 0 })
            .start()

        tween(this.endpos)
            .to(.5, { scale: v3(1, 1, 1) })
            .call(() => {
                AudioPlay.getInstance().playEffect("sound/turntable/gold_libao")
            })
            .delay(nWaitTime)
            .to(.5, { scale: v3(.1, .1, .1) })
            .call(() => {
                this.node.removeFromParent()
                Tween.stopAllByTarget(this.end_light)
                
                ExternalFun.getEventCenter().emit("COIN_ACTION_FINISH")
            })
            .start()

        // light rotation
        let rotaRep = tween(this.end_light).by(2, { angle: 360 })
        tween(this.end_light).repeatForever(rotaRep).start()
        // num ani

        // var oP = v3(this.coin_num.node.position)
        // this.coin_num.node.position.y = oP.y - 20;
        // this.coin_num.node.position.x = this.coin_num.node.position.x + 500;
        if(this.coinNum > 0){
            this.coin_num.node.getComponent(UIOpacity).opacity = 0;

            tween(this.coin_num.node.getComponent(UIOpacity))
                .delay(nWaitTime)
                .by(.5, { opacity: 255 })
                .start()

            tween(this.coin_num.node)
                .delay(nWaitTime)
                .by(.5, { position: v3(0, 20, 0) })
                .start()
        }
    }
    // update (dt) {}
}
