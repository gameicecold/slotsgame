// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, log, macro, ResolutionPolicy, size, Size, UITransform, view, WebView, Node } from 'cc';
const {ccclass, property} = _decorator;

// import { eventNames } from "process";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import SceneManager from '../../../../Script/Model/SceneManager';
import { ExternalFun } from '../../../../Script/External/ExternalFun';

@ccclass('HallWebGame')
export default class HallWebGame extends Component {

    
    @property(WebView)
    webGameView: WebView = null;

    @property(Node)
    m_closeBtn:Node = null;

    // LIFE-CYCLE CALLBACKS:

    // todo
    onLoad () {
        if(this.webGameView){
            var evt = new Component.EventHandler()
            evt.target = this.node;
            evt.component = "HallWebGame"
            evt.handler = "webGameCallBack"
            evt.customEventData = "test"
            this.webGameView.webviewEvents.push(evt)

            this.webGameView.node.on("error", this.webViewError, this)
            this.webGameView.node.on("loaded", this.webViewLoaded, this)
            this.webGameView.node.on("loading", this.webViewLoading, this)

            // this.webGameView.setOnJSCallback
        }
        this.m_closeBtn.on(Node.EventType.TOUCH_END, this.closeWebGame, this)
    }

    // private gameTimer = null;
    // protected onEnable(): void {
    //     if(this.gameTimer){
    //         clearInterval(this.gameTimer);
    //         this.gameTimer = null;
    //     }

    //     this.gameTimer = setInterval(function(){

    //     },600)
    // }

    // protected onDisable(): void {
    //     if(this.gameTimer){
    //         clearInterval(this.gameTimer);
    //         this.gameTimer = null;
    //     }
        
    // }

    start () {

    }

    webViewError(){
        log("[HallWebGame] webViewError")
    }

    // webview exit 也会调用这里？？
    webViewLoaded(a,b,c,d){
        GlobalUserItem.noticeWebGame ++;
        log("[webViewLoaded] GlobalUserItem.noticeWebGame", GlobalUserItem.noticeWebGame)
        if(GlobalUserItem.noticeWebGame >= 2){
            GlobalUserItem.noticeWebGame = 0;
            AudioPlay.getInstance().resumeMusic()
            this.node.removeFromParent()
            view.setOrientation(macro.ORIENTATION_LANDSCAPE)
        }else{
            SceneManager.getInstance().hideWaitLayer()
            // if(this.m_stt == 1){
            //     // todo
            //     setTimeout(() => {
            //         view.setOrientation(macro.ORIENTATION_PORTRAIT)
            //     }, 1000);
            // }
            this.reqModifySizeChange();
            // view.setOrientation(macro.ORIENTATION_AUTO);

            AudioPlay.getInstance().stopMusic()

        }
        
    }

    closeWebGame(){
        log("[closeWebGame]")
        AudioPlay.getInstance().resumeMusic()
        this.node.removeFromParent()
        view.setOrientation(macro.ORIENTATION_LANDSCAPE)
    }
    webViewLoading(){
        log("[HallWebGame] webViewLoading")
    }

    webGameCallBack(wView, eventType, customEventData){
        log("[tangligen] event.customEventData", customEventData)
        log("[tangligen] webGameCallBack  eventType", eventType)
        if(eventType == WebView.EventType.ERROR){
            log("[tangligen] webGameCallBack finish")
        }
    }

    m_isEnterWeb = false;
    setWebViewUrl(url = "https://game.dopagame.com?game_id=17&platform=JJ001&demo=true&lobbyUrl=https://game.dopagame.com/tp666lol&bet=5&landscape=true"){
        this.webGameView.url = url;
    }

    private m_stt = 2;
    setScreenType(tt = 2){
        this.m_stt = tt;
    }

    private g_width = 0;
    private g_height = 0;
    setWidthAndHeight(wd = 0, ht = 0){
        // this.webGameView.node.getComponent(UITransform).width = wd;
        // this.webGameView.node.getComponent(UITransform).height = ht;
        this.g_width = wd;
        this.g_height = ht;
    }

    reqModifySizeChange(){
        // let m_lan: Size = size(this.g_width, this.g_height);
        // let m_pro: Size = size(this.g_height, this.g_width);
        // ExternalFun.ScreenResize1(m_pro, m_lan);

        if(this.g_height > this.g_width){
            // setTimeout(() => {
                // ExternalFun.reqFullScreen();
                view.setOrientation(macro.ORIENTATION_PORTRAIT)
                view["updateWindow"]();
                // view.setDesignResolutionSize(1334, 750, ResolutionPolicy.FIXED_WIDTH);
                
                log("[reqModifySizeChange] ORIENTATION_PORTRAIT")

                // let m_lan: Size = size(this.g_width, this.g_height);
                // let m_pro: Size = size(this.g_height, this.g_width);
                // ExternalFun.ScreenResize1(m_pro, m_lan);
                // view.setDesignResolutionSize(this.g_width, this.g_height, ResolutionPolicy.FIXED_WIDTH);

            // }, 2000);
            
        }
    }

    // update (dt) {}
}
