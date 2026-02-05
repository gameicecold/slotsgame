import { _decorator, Component, Node, Label, v3, sp, UIRenderer, Color, log } from 'cc';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
import { GameProtocol, OLYMPUS_BUNDLE_NAME } from './OlympusGameConfig';
import { tween } from 'cc';
import { AudioPlay } from '../../../Script/External/AudioPlay';
const { ccclass, menu, property } = _decorator;

const NORMAL_SCALE = 1//0.96;
@ccclass('OlympusItem')
@menu('Game/Olympus/Item')
export class OlympusItem extends Component {
    @property(Node)
    public normalNode:Node = null;
    @property(sp.Skeleton)
    public normalAni: sp.Skeleton = null;
    @property(Node)
    public aniNode:Node = null;
    @property(Node)
    public boomNode:Node = null;
    @property(sp.Skeleton)
    public boomAni: sp.Skeleton = null;
    @property(Node)
    public multiNode:Node = null;
    @property(sp.Skeleton)
    public multiAni: sp.Skeleton = null;
    @property(sp.Skeleton)
    public lightAni: sp.Skeleton = null;
    @property(Label)
    public multiLabel: Label = null;
    public _value = -1;
    private _multiVal = 0;
    private _lineCount = 0;
    private _bSpecial = false;

    public endY = 0;
    public playedAni = false;

    setValue(_val: number, spineData: any, multi: any) {
        // log("[OlympusItem] _val", _val)
        // log("[OlympusItem] spineData", spineData)
        this.endY = 0;
        this._value = _val;
        this._bSpecial = _val == GameProtocol.SPECIAL_ICON;
        this.node.scale = v3(NORMAL_SCALE, NORMAL_SCALE, NORMAL_SCALE);

        this.node.setSiblingIndex(0) 

        this._multiVal = multi;
        this.playedAni = false;
        this.normalAni.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
        this.normalAni.getComponent(sp.Skeleton).premultipliedAlpha = false;
        if(spineData){
            this.normalAni.skeletonData = spineData;
        }
        if (this._bSpecial) {
            setTimeout(() => {
                this.showMulti();
            }, 300);
            return;
        }
        this.showNormal();
    }

    addCount() {
        this._lineCount++;
    }

    checkSame(val: any) {
        if (this._value == val) {
            this._lineCount++;
            return true;
        }
        return false;
    }

    getEndY() {
        return this.endY;
    }

    reset() {
        this._value = -1;
        this._lineCount = 0;
        this._bSpecial = false;
    }

    showJackpot(delT: any, endY: any) {
        this.endY = endY;
        if (this._value == GameProtocol.JACKPOT_ICON) {
            tween(this.node)
                .delay(delT + 0.2)
                .to(0.1, { scale: v3(1.05, 1.05, 1.05) })
                .to(0.1, { scale: v3(1, 1, 1) })
                .start()
        }
    }

    resetShow() {
        this.showNormal();
    }

    showNormal() {
        this.aniNode.active = false;
        this.normalNode.active = true;
        this.boomNode.active = false;
        this.multiNode.active = false;
        this.normalAni.node.getComponent(UIRenderer).color = Color.WHITE;
        this.normalAni.setAnimation(0, "a1", false);
    }

    showMulti() {
        this.normalNode.active = false;
        this.multiNode.active = true;
        this.multiLabel.string = this._multiVal + 'x';
        this.multiLabel.node.scale = v3(0, 0, 0);
        this.multiLabel.node.active = true;
        this.lightAni.node.active = false;
        this.playedAni = true;
        tween(this.multiLabel.node)
            .to(0.3, { scale: v3(1.1, 1.1, 1.1) })
            .to(0.1, { scale: v3(1, 1, 1) })
            .delay(0.3)
            .call(() => {
                this.multiAni.setAnimation(0, idx + 'b', false);
                this.multiAni.addAnimation(0, idx + 'a', true);
                this.playEffect('kills')
            })
            .start()
        let idx = this.getMultiIdx();
        this.multiAni.setAnimation(0, idx + 'a', true);
    }

    getMultiIdx() {
        if (this._multiVal > 7) {
            return 4;
        } else if (this._multiVal > 4) {
            return 3;
        } else if (this._multiVal > 2) {
            return 2;
        }
        return 1;
    }

    getMultiLabelNode(idx: any) {
        let iidx = this.getMultiIdx();
        tween(this.node)
            .delay(idx * 1.2)
            .call(() => {
                this.multiAni.setAnimation(0, iidx + 'c', false);
                this.multiAni.addAnimation(0, iidx + 'a', true);
            })
            .start()
        return this.multiLabel.node;
    }

    getMulti() {
        return this._multiVal;
    }

    isSpecial() {
        return this._bSpecial;
    }

    grayItem() {
        this.normalAni.node.getComponent(UIRenderer).color = new Color(112, 128, 105);
    }

    ungrayItem() {
        this.normalAni.node.getComponent(UIRenderer).color = new Color(255, 255, 255);
    }

    getItemValue() {
        return this._value;
    }

    showLightAni() {
        if (this._lineCount <= 0) { return false; }

        // this.node.zIndex = 10; 
        this.node.setSiblingIndex(10)

        this.aniNode.active = true;
        this.normalNode.active = true;
        this.boomNode.active = false;
        this.normalAni.setAnimation(0, "a2", false);
        this.normalAni.setCompleteListener(() => {
            this.normalAni.setCompleteListener(null);
            this.showBoomAni();
        })
        this.reset();
        return true;
    }

    showBoomAni() {
        this.normalNode.active = false;
        this.boomNode.active = true;
        this.boomAni.setAnimation(0, "a1", false);
        this.playEffect('end')
    }

    playEffect(effName: string, needStop = false) {
        // if(needStop) 
        // vv.audioMgr.stopAllEffects(); 
        // vv.audioMgr.playSFX(effName);  
        AudioPlay.getInstance().playEffect(`audio/${effName}`, false, OLYMPUS_BUNDLE_NAME);
    }

}
