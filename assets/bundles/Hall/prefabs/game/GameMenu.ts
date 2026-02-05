import { _decorator, Component, log, Node, tween, Tween, UITransform, v3, view } from 'cc';
import { AudioPlay } from '../../../../Script/External/AudioPlay';
import { GlobalUserItem } from '../../../../Script/Model/GlobalUserItem';
import { GameFrameEngine } from '../../../../Script/Model/GameFrameEngine';
import SceneManager from '../../../../Script/Model/SceneManager';
const { ccclass, property } = _decorator;

@ccclass('GameMenu')
export class GameMenu extends Component {
    @property(Node)
    public musicBtn = null;
    @property(Node)
    public effectBtn = null;
    @property(Node)
    public shakeBtn = null;

    onLoad () {
        // this._gameScene = ScenceManager.Instance().getGameComponent(); 
        this.upSetting()
    }

    onClickClose () {
        log("GameMenu[onClickClose]")
        // this.node.active = false;
        if(this.m_func){
            this.m_func();
        }

    }
    private m_func = null;
    setCloseFunc(func){
        this.m_func = func;
    }
    protected start(): void {
        this.show();
    }
    show () {
        // this.upSetting(); 
        let rootNode = this.node.getChildByName("RootNode"); 
        let desX = rootNode.getComponent(UITransform).width/2 - view.getVisibleSize().width/2; 
        rootNode.position =v3(desX-800, rootNode.position.y, 0); 
        this.node.active = true; 
        Tween.stopAllByTarget(rootNode);
        tween(rootNode) 
        .to(0.2, {position:v3(desX+30, rootNode.position.y)}) 
        .to(0.05, {position:v3(desX, rootNode.position.y)}) 
        .start() 
    }

    onBtnBangZhu () {
        // todo
        // if(cc.vv.config.ReviewApk) { 
            // return; 
        // } 
        // var self = this; 
        // if (self._gameScene.getGameKind() == GameConstant.KIND_ID_MAYASLOT || self._gameScene.getGameKind() == GameConstant.KIND_ID_FRUITSL ||   
        // self._gameScene.getGameKind() == GameConstant.KIND_ID_FISHING || self._gameScene.getGameKind() == GameConstant.KIND_ID_AZTEC 
        // || self._gameScene.getGameKind() == GameConstant.KIND_ID_FISHINGPLUS || self._gameScene.getGameKind() == GameConstant.KIND_ID_GOLDTIGER 
        // || self._gameScene.getGameKind() == GameConstant.KIND_ID_SUGAR) { 
            // if (self._gameScene.onClickRule) self._gameScene.onClickRule(); 
        // } 
        // else { 
            // cc.resources.load("GamePrefabs/homescence/rule", cc.Prefab, function (err, prefab) { 
                // if (!self._rule) { 
                    // self._rule = cc.instantiate(prefab); 
                    // self._rule.parent = self.node; 
                // } 
                // self._rule.getComponent("homeRule").showGameRuleByGameID(self._gameScene.getGameKind()); 
            // }); 
        // } 
    }

    upSetting () {
        let bMusic = GlobalUserItem.bSoundAble; 
        let bEffect = GlobalUserItem.bEffectAble; 
        let bShake = true; 
        this.musicBtn.getChildByName("on").active = bMusic; 
        this.musicBtn.getChildByName("off").active = !bMusic; 
        this.effectBtn.getChildByName("on").active = bEffect; 
        this.effectBtn.getChildByName("off").active = !bEffect; 
        this.shakeBtn.getChildByName("on").active = bShake; 
        this.shakeBtn.getChildByName("off").active = !bShake; 
    }

    onClickMusic () {
        // if(cc.vv.audioMgr.bgmVolume > 0) { 
            // cc.vv.audioMgr.setBGMVolume(0, false, true); 
        // }else{ 
            // cc.vv.audioMgr.setBGMVolume(1, false, true); 
        // } 
        // this.upSetting(); 
        GlobalUserItem.bSoundAble = !GlobalUserItem.bSoundAble
        AudioPlay.getInstance().setMusicEnable(GlobalUserItem.bSoundAble)
        this.upSetting();
    }

    onClickEffect () {
        // if(cc.vv.audioMgr.sfxVolume > 0) { 
            // cc.vv.audioMgr.setSFXVolume(0, false, true); 
        // }else{ 
            // cc.vv.audioMgr.setSFXVolume(1, false, true); 
        // } 
        // this.upSetting(); 
        GlobalUserItem.bEffectAble = !GlobalUserItem.bEffectAble;
        AudioPlay.getInstance().setEffectEnable(GlobalUserItem.bEffectAble)
        this.upSetting();
    }

    onClickShake () {
        // if(cc.vv.audioMgr.shakeOpen > 0) { 
            // cc.vv.audioMgr.setShakeOpen(0); 
        // }else{ 
            // cc.vv.audioMgr.setShakeOpen(1); 
        // } 
        // this.upSetting(); 
    }

    onClickLeave () {
        // this._gameScene.exitGameWhenPlaying(); 
        // GameFrameEngine.getInstance().backToHall();
        GameFrameEngine.getInstance().StandUp(1);
        SceneManager.getInstance().showWaitLayer()
    }

}
