import { _decorator, Sprite, Node, sp, Tween, log, v3, Label, SpriteAtlas, tween } from 'cc';
import { LBItem } from '../../Hall/script/Game/LB/LBItem';
import { GoldCowGameProtocol } from './GoldCowGameProtocol';
import SceneManager from '../../../Script/Model/SceneManager';
const { ccclass, menu, property } = _decorator;

@ccclass('GoldCowItem')
@menu('Game/GoldCow/Item')
export class GoldCowItem extends LBItem {
    private _totalCount = 1;
    @property(Sprite)
    public iconBg: Sprite = null;
    @property(Node)
    public particleNode: Node = null;
    @property(Node)
    public iconParticle: Node = null;
    @property(Node)
    public detailBg: Node = null;
    @property(Node)
    public leftBg: Node = null;
    @property(Node)
    public rightBg: Node = null;

    public bSunCoin = false;
    public _spineDatas: any = null;
    public isShowDetail: boolean = false;

    setValue(_val: any, spineDatas: any, spriteFrame: Array<SpriteAtlas> = null, isNormal: boolean = false, isShowDetail: boolean = false) {
        // this.node.stopAllActions()
        Tween.stopAllByTarget(this.node)
        // tween(this.node).stop()
        this._value = _val;
        this._bSpecial = this.bSunCoin;
        this._spineDatas = spineDatas;
        this.isShowDetail = isShowDetail;
        this.iconBg.node.active = true;
        if(spineDatas[this._value]){
            this.normalAni.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
            this.normalAni.premultipliedAlpha = false;
            this.normalAni.skeletonData = spineDatas[this._value];
        }
        this.normalBG.active = false;
        this.aniNode.active = false;
        let frame = spriteFrame[0].getSpriteFrame(isNormal ? GoldCowGameProtocol.ITEM_NAMES[this._value] : GoldCowGameProtocol.ITEM_SCROLL_NAMES[this._value]);
        if (frame == null) {
            log("frame is NULL this._value = " + this._value);
        }
        // log("[GoldCowItem] setValue[value] [isShowDetail]",this._value, isShowDetail)
        this.iconBg.spriteFrame = frame;

        let sSize = isNormal ? 1 : 2
        // log("[GoldCowItem] setValue[sSize]", sSize)
        this.iconBg.node.scale = v3(sSize, sSize,sSize);
        if (isShowDetail) {
            this.iconBg.node.active = false;
        }

        if (this._value == 6) {
            // this.normalBG.x = -7;
            // this.normalBG.y = -5;
            this.normalBG.position = v3(-7, -5)

        } else if (this._value == 5) {
            // this.normalBG.x = 3;
            // this.normalBG.y = 6;
            this.normalBG.position = v3(3, 6)

        } else if (this._value == 4) {
            // this.normalBG.x = 2;
            // this.normalBG.y = 7;

            this.normalBG.position = v3(2, 7)
        } else if (this._value == 3) {
            // this.normalBG.x = 1;
            // this.normalBG.y = 4;
            this.normalBG.position = v3(1, 4)
        } else if (this._value == 2) {
            // this.normalBG.x = 6;
            // this.normalBG.y = 5;
            this.normalBG.position = v3(6, 5)
        } else if (this._value == 1) {
            // this.normalBG.x = 3;
            // this.normalBG.y = 3;
            this.normalBG.position = v3(3, 3)
        } else if (this._value == 0) {
            // this.normalBG.x = 0;
            // this.normalBG.y = -4;
            this.normalBG.position = v3(0, -4)
        } else {
            // this.normalBG.x = 0;
            // this.normalBG.y = 0;
            this.normalBG.position = v3(0)
        }
    }

    getValue() {
        return this._value;
    }

    resetShow() {
        if (this._totalCount > 1 || this._totalCount < 0) {
            return;
        }
        this.showNormal();
    }

    showNormal() {
        // log("[showNormal]")
        // this.node.stopAllActions()
        // this.normalBG.stopAllActions();
        Tween.stopAllByTarget(this.node)
        Tween.stopAllByTarget(this.normalBG)
        this.aniNode.active = false;
        this.iconParticle.active = false;
    }

    showAppearAni() {
        log("[showAppearAni]")
        if (this._value != GoldCowGameProtocol.WILD_ICON) return;
        log("this.normalBG.scale = " + this.normalBG.scale + ", this.node.scale = " + this.node.scale);
        this.normalBG.active = true;
        // this.normalBG.stopAllActions();
        Tween.stopAllByTarget(this.normalBG)
        // tween(this.normalBG).stop()
        this.normalAni.clearTracks();
        this.normalAni.setToSetupPose();
        this.normalAni.setAnimation(0, "spawn", false);
        this.normalAni.setAnimation(1, "win", false);
        this.normalAni.setCompleteListener((event) => {
            this.normalAni.setCompleteListener(null);
            this.normalAni.node.active = false;
        });
    }

    showLightAni(isLarge: boolean = false) {
        if (this._totalCount > 1) {
            return;
        }
        if (this._lineCount <= 0) {
            this.showNormal();
            return;
        }
        log("[tanglgien] showLightAni")
        this.iconBg.node.active = false;
        this.normalBG.active = true;
        // this.normalBG.stopAllActions();
        Tween.stopAllByTarget(this.normalBG)
        this.aniNode.active = true;
        // this.aniNode.stopAllActions();
        Tween.stopAllByTarget(this.aniNode)
        this.aniNode.getComponent(sp.Skeleton).clearTracks();
        this.aniNode.getComponent(sp.Skeleton).setToSetupPose();
        if (isLarge) {
            this.normalBG.scale = v3(3,3,3);
            this.aniNode.scale = v3(1.35,1.35,1.35);

            this.aniNode.getComponent(sp.Skeleton).setAnimation(0, "animation_bg_da", true);
        } else {
            this.normalBG.scale = v3(1,1,1);
            this.aniNode.scale = v3(1.5,1.5,1.5);

            this.aniNode.getComponent(sp.Skeleton).setAnimation(0, "animation_bg", false);
        }
        this.iconParticle.active = true;
        // this.iconParticle.stopAllActions();
        Tween.stopAllByTarget(this.iconParticle)
        // this.iconParticle.getComponent(sp.Skeleton).clearTracks();
        this.iconParticle.getComponent(sp.Skeleton).setToSetupPose();
        this.iconParticle.getComponent(sp.Skeleton).setAnimation(0, "animation_lizi", false)
        this.normalAni.setAnimation(0, "win", false);
    }

    getParticle() {
        return this.particleNode;
    }

    onClickItem() {
        if (!this.isShowDetail) return;
        if (this.leftBg.active || this.rightBg.active) {
            this.leftBg.active = false;
            this.rightBg.active = false;
            return;
        }
        // ScenceManager.Instance().getGameComponent().showItemTimesDetail(true);
        let mSc = SceneManager.getInstance().currGameSceneScript;
        if(mSc){
            mSc.gameSceneCript.showItemTimesDetail(true)
        }
        log("onClickItem this.node.x = " + this.node.position.x + ", this.detailBg.active = " + this.detailBg.active);
        this.leftBg.active = this.node.position.x <= 0;
        this.rightBg.active = this.node.position.x > 0;
        let aniNode = undefined;
        let timesNode = undefined;
        if (this.leftBg.active) {
            this.leftBg.getChildByName("icon").getComponent(sp.Skeleton).skeletonData = this._spineDatas[this._value];
            aniNode = this.leftBg.getChildByName("icon").getComponent(sp.Skeleton);
            timesNode = this.leftBg.getChildByName("times").getComponent(Label);
        } else {
            this.rightBg.getChildByName("icon").getComponent(sp.Skeleton).skeletonData = this._spineDatas[this._value];
            aniNode = this.rightBg.getChildByName("icon").getComponent(sp.Skeleton);
            timesNode = this.rightBg.getChildByName("times").getComponent(Label);
        }
        timesNode.string = GoldCowGameProtocol.ITEM_TIMES[this._value];
        aniNode.setAnimation(0, "win", true);
    }

    hideDetailBg() {
        this.leftBg.active = false; 
        this.rightBg.active = false; 
    }

}