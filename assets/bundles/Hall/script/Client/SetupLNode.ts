import { _decorator, Component, Button, Toggle, Label, log, sys, NodeEventType, director } from 'cc';
const {ccclass, property} = _decorator;

import { BaseFrame } from "../../../../Script/BaseFrame";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { WindowAction, TYPE_WINDOW_ACTION } from "../../../../Script/External/WindowAction";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { PlazaLayer } from "./PlazaLayer";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('SetupLNode')

export class SetupLNode extends Component {

    @property(Button)
    blyout: Button = null;

    @property(Button)
    bscgb: Button = null;

    @property(Toggle)
    togsond: Toggle = null;//界面上他妈的是music，即特效
    @property(Toggle)
    togsound2: Toggle = null;//界面上他妈的是sound

    @property(Label)
    vlsverlab: Label = null;


    onLoad() {
        log("set_open",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID))

        this.loadconfig();

        if(GlobalUserItem.SCENE_TAG != PublicDefine.SCENE_TAG_GAME){
            this.blyout.node.active = true;
        }else{
            this.blyout.node.active = false;
        }
        
        if(GlobalUserItem.bSoundAble){
            this.togsound2.isChecked = true;
        }else{
            this.togsound2.isChecked = false
        }        
        var back = this.togsound2.node.getChildByName("Background");
        back.active = !this.togsound2.isChecked;
        
        if(GlobalUserItem.bEffectAble){
            this.togsond.isChecked = true;
        }else{
            this.togsond.isChecked = false;
        }
        var back2 = this.togsond.node.getChildByName("Background");
        back2.active = !this.togsond.isChecked;
    }

    loadconfig(){
        let soundkey = 'bSoundAble';
        let effectkey = 'bEffectAble';
        log("------bSoundAble", sys.localStorage.getItem(soundkey))
        log("------bEffectAble", sys.localStorage.getItem(effectkey))
        if (1==sys.localStorage.getItem(soundkey)) {      
            GlobalUserItem.bSoundAble = true;
        }else if(0==sys.localStorage.getItem(soundkey)){
            GlobalUserItem.bSoundAble = false;
        }
        else {
            GlobalUserItem.bSoundAble = true;
        }
        if (1==sys.localStorage.getItem(effectkey)) {            
            GlobalUserItem.bEffectAble = true;
        }else if(0==sys.localStorage.getItem(effectkey)){
            GlobalUserItem.bEffectAble = false;
        }
        else {
            GlobalUserItem.bEffectAble = true;
        }
    }
    start() {
        log("SettingLayer start");
        this.blyout.node.on(NodeEventType.TOUCH_END, this.btnCallback, this);
        this.bscgb.node.on(NodeEventType.TOUCH_END, this.btnCallback, this);
        // var shdow = this.node.getChildByName("layout").getComponent(Layout);
        // shdow.node.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        var nodeAction = this.node.getChildByName("content");
        WindowAction.getInstance().playAction(nodeAction,TYPE_WINDOW_ACTION.WINACTION_SCALE);
        this.vlsverlab.string = GlobalLanText.getStr("setupLNode_string1") + PublicDefine.Version;
    }

    btnCallback(event) {
        var button = event.target;

        if (button == this.blyout.node) {

            log("==click logout");
            AudioPlay.getInstance().playWindowSound(1);

            // GlobalUserItem.TDOnEvent("set_loginout_clicks");
            // var nodePlaza = this.node.getParent();
            // GlobalUserItem.TDOnEvent("hall_stay_time",GlobalUserItem.nowScene,ExternalFun.CalculationStayTime(nodePlaza.getComponent(PlazaLayer).stay_time))
            GlobalUserItem.resttData();
            BaseFrame.getInstance().CloseSocket();
    
            director.loadScene("LogonLayer");
        }
        else if (button == this.bscgb.node) {
            AudioPlay.getInstance().playWindowSound(0);
            this.node.removeFromParent();
        }
        else if (button.name == "layout") {
            // AudioPlay.getInstance().playWindowSound(0);
            // this.node.removeFromParent();
        }
    }

    //背景切换事件
    bgCallback(event) {
        
    }

    //music
    onToggleSound(event:Toggle){
        AudioPlay.getInstance().playWindowSound(1);
        log("-----onToggleSound");
        var isChecked = event.isChecked;
        var back = event.node.getChildByName("Background");
        back.active = !isChecked;
        
        GlobalUserItem.bSoundAble = isChecked;
        if (isChecked) {
            GlobalUserItem.TDOnEvent("set_sound_on","scene",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
        } else{
            GlobalUserItem.TDOnEvent("set_sound_off","scene",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
        }
        
        AudioPlay.getInstance().setMusicEnable(isChecked);
    }
    //effect
    onToggleVib(event:Toggle){
        AudioPlay.getInstance().playWindowSound(1);

        log("-----onToggleVib");
        var isChecked = event.isChecked;
        var back = event.node.getChildByName("Background");
        back.active = !isChecked;
        GlobalUserItem.bEffectAble = isChecked;
        if (isChecked) {
            GlobalUserItem.TDOnEvent("set_music_on","scene",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
        } else{
            GlobalUserItem.TDOnEvent("set_music_off","scene",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
        }
        AudioPlay.getInstance().setEffectEnable(isChecked);       
    }

    onbtnClose(event) {
        log("==click close");
        let sound = 0;       
        if (GlobalUserItem.bSoundAble == true){
            sound = 1;
        }
        let eff = 0;
        if (GlobalUserItem.bEffectAble == true){
            eff = 1;
        }
        sys.localStorage.setItem('bSoundAble', sound);
        sys.localStorage.setItem('bEffectAble',eff); 
    }

}
