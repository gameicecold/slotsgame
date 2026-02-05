import { _decorator, log, sp, Sprite, SpriteAtlas, Tween, v3 } from 'cc';
// import { LBItem } from "..\..\..\SubGamePublic\LB\script\LBItem";
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
// import { GameProtocol } from './FruitSLGameProtocol';

import { LBItem } from '../../Hall/script/Game/LB/LBItem';
import { FruitSLGameProtocol } from './FruitSLGameProtocol';
import SceneManager from '../../../Script/Model/SceneManager';
const { ccclass, menu, property } = _decorator;

//import ScenceManager from 'HNScenceManager'
@ccclass('FruitSLItem')
@menu('Game/FruitSL/Item')
export class FruitSLItem extends LBItem {
    private _totalCount = 1;
    @property(Sprite)
    public iconBg :Sprite= null;

    public bSunCoin = false;
    public _spineDatas: any = null;

    //setValue (_val, spineDatas, spriteFrame, isNormal :boolean = false, isShowDetail: boolean = false) {
    setValue(_val: any, spineDatas: any, spriteFrame: Array<SpriteAtlas> = null, isNormal: boolean = false, isShowDetail: boolean = false) {
        ///this.node.stopAllActions() 
        Tween.stopAllByTarget(this.node)
        this._value = _val; 
        this._bSpecial = this.bSunCoin; 
        this._spineDatas = spineDatas; 
        this.iconBg.node.active = true; 
        //this.normalAni.skeletonData = spineDatas[this._value]; 
        this.normalBG.active = false; 
        if(spineDatas[this._value]){
            this.normalAni.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
            this.normalAni.premultipliedAlpha = false;
            this.normalAni.skeletonData = spineDatas[this._value];
        }
        if(spriteFrame[this._value]){
            let frame = spriteFrame[this._value].getSpriteFrame(isNormal ? FruitSLGameProtocol.ITEM_NAMES[this._value] : FruitSLGameProtocol.ITEM_SCROLL_NAMES[this._value]); 
            this.iconBg.spriteFrame = frame; 
        }else{
            log("错误ID  this._value = "+this._value)
        }
    }

    getValue () {
        return this._value; 
    }

    resetShow () {
        if(this._totalCount > 1 || this._totalCount < 0) { 
            return; 
        } 
        this.showNormal(); 
    }

    showNormal () {
        // this.node.stopAllActions() 
        // this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        Tween.stopAllByTarget(this.normalBG)
    }

    showLightAni () {
        if(this._totalCount > 1) { 
            return; 
        } 
        if(this._lineCount <= 0) { 
            this.showNormal(); 
            return; 
        } 
        this.iconBg.node.active = false; 
        this.normalBG.active = true; 
        //this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.normalBG)
        this.normalAni.skeletonData = this._spineDatas[this._value]; 
        if (this._value == 7) { 
            // this.normalBG.x = -10; 
            // this.normalBG.y = -190; 
            this.normalBG.position = v3(-10, -190)
        } else if (this._value == 6) { 
            // this.normalBG.x = 10; 
            // this.normalBG.y = 5; 
            this.normalBG.position = v3(10, 5)
        } else if (this._value == 5) { 
            // this.normalBG.x = -3; 
            // this.normalBG.y = 210; 
            this.normalBG.position = v3(-3, 210)
        } else if (this._value == 4) { 
            // this.normalBG.x = -60; 
            // this.normalBG.y = -20; 
            this.normalBG.position = v3(-60, -20)
        } else if (this._value == 3) { 
            // this.normalBG.x = 10; 
            // this.normalBG.y = 5; 
            this.normalBG.position = v3(10, 5)
        } else if (this._value == 2) { 
            // this.normalBG.x = 13; 
            // this.normalBG.y = 5; 
            this.normalBG.position = v3(13, 5)
        } else if (this._value == 1) { 
            // this.normalBG.x = 15; 
            // this.normalBG.y = 10; 
            this.normalBG.position = v3(15, 10)
        } else if (this._value == 0) { 
            // this.normalBG.x = -10; 
            // this.normalBG.y = -30; 
            this.normalBG.position = v3(-10, -30)
        } else { 
            // this.normalBG.x = 0; 
            // this.normalBG.y = 0; 
            this.normalBG.position = v3(0,0)
        } 
       let normalBgscale = this._value == 4 ? 2 : 1; 
        this.normalBG.scale = v3(normalBgscale,normalBgscale,normalBgscale)
        this.normalAni.setAnimation(0, "win", false); 
    }
}