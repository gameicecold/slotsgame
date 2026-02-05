import { _decorator, Sprite, Node, tween, v3, sp, Label, Tween, log, SpriteAtlas } from 'cc';
import { LBItem } from "../../Hall/script/Game/LB/LBItem";
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
// import { GameProtocol } from './GoldTigerGameProtocol';
const { ccclass, menu, property } = _decorator;

//import { GameProtocol,GOLDTIGER_BUNDLE_NAME } from './GoldTigerGameConfig';
import SceneManager from '../../../Script/Model/SceneManager';
import { CMD_GC_GameConfig, CMD_GC_GameResult, GOLD_TIGER_BD_NAME, GoldTigerGameProtocol } from './GoldTigerGameProtocol';
import { AudioPlay } from '../../../Script/External/AudioPlay';

//import ScenceManager from 'HNScenceManager'
@ccclass('GoldTigerItem')
@menu('Game/GoldTiger/Item')
export class GoldTigerItem extends LBItem {
    private _totalCount = 1;
    @property(Sprite)
    public iconBg :Sprite = null;
    @property(Node)
    public particleNode :Node= null;
    @property(Node)
    public detailBg:Node = null;
    @property(Node)
    public leftBg :Node= null;
    @property(Node)
    public rightBg :Node= null;
   

    public bSunCoin = false;
    public _spineDatas:any = null
    public isShowDetail :boolean= false
    setValue (_val: any, spineDatas: any, spriteFrame: Array<SpriteAtlas>  = null, isNormal: boolean = false, isShowDetail: boolean = false) {
        //this.node.stopAllActions() 
        //tween(this.node).stop()
        Tween.stopAllByTarget(this.node)

        // 设置item数据
        this._value = _val; 
        this._bSpecial = this.bSunCoin//_val == this.bSunCoin;//GoldTigerGameProtocol.SPECIAL_ICON;//
        this._spineDatas = spineDatas; 
        this.isShowDetail = isShowDetail; 
          // 设置值的时候让背景显示
        this.iconBg.node.active = true; 

         // 设置spine动画数据，分成两组plist上 
         if(spineDatas[this._value]){
            this.normalAni.skeletonData = spineDatas[this._value]; 
         }
        
        // 初始化时不需要显示动画
        this.normalBG.active = false; 
        this.aniNode.active = false;
         // 设置图标背景图片
       // log("GoldTigerGameProtocol.ITEM_NAMES[" + this._value + "] = " + GoldTigerGameProtocol.ITEM_NAMES[this._value])
      //  log("GoldTigerGameProtocol.ITEM_SCROLL_NAMES[" + this._value + "] = " + GoldTigerGameProtocol.ITEM_SCROLL_NAMES[this._value])

        let frame = undefined; 
        if (this._value == GoldTigerGameProtocol.WILD_ICON) { 
            frame = spriteFrame[1].getSpriteFrame(isNormal ? GoldTigerGameProtocol.ITEM_NAMES[this._value] : GoldTigerGameProtocol.ITEM_SCROLL_NAMES[this._value]); 
        } else { 
            frame = spriteFrame[0].getSpriteFrame(isNormal ? GoldTigerGameProtocol.ITEM_NAMES[this._value] : GoldTigerGameProtocol.ITEM_SCROLL_NAMES[this._value]); 
        } 
        this.iconBg.spriteFrame = frame; 
    //    this.iconBg.node.scale = isNormal ? 1 : 1.8; 
          let sSzie = isNormal ? 1 : 1.8; 
          this.iconBg.node.scale = v3(sSzie,sSzie,sSzie)
        if (isShowDetail) { 
            this.iconBg.node.active = false; 
        } 
        if (this._value == 6) { 
            // this.normalBG.x = 0; 
            // this.normalBG.y = -10; 
            this.normalBG.setPosition(v3(0 ,-10 ,this.normalBG.position.z))
            //this.normalBG.position = v3(0, -10)
        } else if (this._value == 5) { 
            // this.normalBG.x = 0; 
            // this.normalBG.y = 5; 
            this.normalBG.setPosition(v3(0 ,5 ,this.normalBG.position.z))
          //  this.normalBG.position = v3(0, 5)
        } else if (this._value == 4) { 
            // this.normalBG.x = -5; 
            // this.normalBG.y = 13; 
            this.normalBG.setPosition(v3(-5 ,13 ,this.normalBG.position.z))
           // this.normalBG.position = v3(-5, 13)
        } else if (this._value == 3) { 
            // this.normalBG.x = -2; 
            // this.normalBG.y = 7; 
            this.normalBG.setPosition(v3(-2 ,7 ,this.normalBG.position.z))
        } else if (this._value == 2) { 
            // this.normalBG.x = -2; 
            // this.normalBG.y = 7; 
            this.normalBG.setPosition(v3(-2 ,7 ,this.normalBG.position.z))
        } else if (this._value == 1) { 
            // this.normalBG.x = 0; 
            // this.normalBG.y = 2; 
            this.normalBG.setPosition(v3(0 ,2 ,this.normalBG.position.z))
        } else if (this._value == 0) { 
            // this.normalBG.x = 7; 
            // this.normalBG.y = 8; 
            this.normalBG.setPosition(v3(7 ,8 ,this.normalBG.position.z))
        } else { 
            // this.normalBG.x = 0; 
            // this.normalBG.y = 0; 
            this.normalBG.setPosition(v3(0,0 ,this.normalBG.position.z))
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
        //this.node.stopAllActions() 
        //this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        Tween.stopAllByTarget(this.normalBG)
        this.aniNode.active = false; 
    }

    showAppearAni () {
        if (this._value != GoldTigerGameProtocol.WILD_ICON) return; 
        this.normalBG.active = true; 
       // this.normalBG.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        this.normalAni.clearTracks(); 
        this.normalAni.setToSetupPose(); 

        this.normalAni.setAnimation(0, "spawn", false); 
        this.normalAni.setCompleteListener((event)=>{ 
            this.normalAni.setCompleteListener(null); 
            this.normalAni.node.active = false; 
        }); 
    }

    showLightAni (isLarge: any = null) {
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
        this.aniNode.active = true; 
        //this.aniNode.stopAllActions(); 
        Tween.stopAllByTarget(this.aniNode)

        this.aniNode.getComponent(sp.Skeleton).clearTracks(); 
        this.aniNode.getComponent(sp.Skeleton).setToSetupPose(); 
        if (isLarge) { 
            //this.normalBG.scale = 3; 
            this.normalBG.setScale(v3(3,3,3))
            //this.aniNode.scale = 1.35; 
            this.aniNode.setScale(v3(1.35,1.35,1.35))
            this.aniNode.getComponent(sp.Skeleton).setAnimation(0, "animation_bg_da", true); 
        } else { 
            //this.normalBG.scale = 1; 
            this.normalBG.setScale(v3(1,1,1))
            //this.aniNode.scale = 1.5; 
            this.aniNode.setScale(v3(1.5,1.5,1.5))
            this.aniNode.getComponent(sp.Skeleton).setAnimation(0, "animation_bg", false); 
        } 
     
        this.normalAni.setAnimation(0, "win", false); 
      
     
        if (this._value == GoldTigerGameProtocol.WILD_ICON) { 
            this.normalAni.addAnimation(1, "idle", true); 
        } else { 
            this.normalAni.addAnimation(1, "win_idle", true); 
        } 
    }

    getParticle () {
        return this.particleNode; 
    }

    onClickItem () {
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

        log("onClickItem this.node.active = "+ this.node.active)
        log("onClickItem this.node.x = " + this.node.position.x + ", this.detailBg.active = " + this.detailBg.active);
        this.leftBg.active = this.node.position.x <= 0; 
        this.rightBg.active = this.node.position.x > 0; 
        let aniNode:sp.Skeleton = undefined; 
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
        timesNode.string = GoldTigerGameProtocol.ITEM_TIMES[this._value]; 
        if (this._value == GoldTigerGameProtocol.WILD_ICON) { 
            if(aniNode&& aniNode.skeletonData){
                aniNode.setAnimation(0, "idle", true); 
            }
        } else { 
            if(aniNode&& aniNode.skeletonData){
                aniNode.setAnimation(0, "win_idle", true); 
            }
        } 
    }

    hideDetailBg () {
        this.leftBg.active = false; 
        this.rightBg.active = false; 
    }

}
