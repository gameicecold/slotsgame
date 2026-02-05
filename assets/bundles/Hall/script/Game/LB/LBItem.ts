import { _decorator, Component, Node, sp, Tween } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LBItem')
export class LBItem extends Component {
    @property(Node)
    public normalBG:Node = null;
    @property(sp.Skeleton)
    public normalAni:sp.Skeleton = null;
    @property(Node)
    public aniNode:Node = null;
    public _value = -1;
    public _lineCount = 0;
    public _bSpecial = false;

    setValue (_val: any, spineData: sp.SkeletonData, _bSpe: any) {
        this._value = _val; 
        this._bSpecial = _bSpe; 
        if(spineData)
            this.normalAni.skeletonData = spineData; 
        this.showNormal(); 
    }

    resetCount () {
        this._lineCount = 0; 
        this.showNormal(); 
    }

    addCount () {
        this._lineCount++; 
    }

    setCount (_val: any) {
        this._lineCount = _val; 
    }

    getCount () {
        return this._lineCount; 
    }

    showNormal () {
        // this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG)
        this.aniNode.active = false; 
        // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a1", false); 
    }

    showLightAni () {
        if(this._lineCount <= 0) { 
            this.showNormal(); 
            return; 
        } 
        this.aniNode.active = true; 
        // this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG)
        // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a2", false); 
    }

    showLightAniNoScale () {
        if(this._lineCount <= 0) { 
            this.showNormal(); 
            return; 
        } 
        this.aniNode.active = true; 
        // this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG)
    }

    showSpecialAni () {
        if(!this._bSpecial) { 
            return; 
        } 
        // this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG);
        // this.normalAni.clearTracks(); 
        this.normalAni.setAnimation(0, "a2", false); 
    }

}
