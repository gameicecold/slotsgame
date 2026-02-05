/*
*场景管理类
*/
import LoadingLayer from "../Client/LoadingLayer";
import { GameFrameEngine } from "./GameFrameEngine";
import { ExternalFun } from "../External/ExternalFun";
import { BaseFrame } from "../BaseFrame";
import GameTool from "../Game/GameTool";
import { GlobalUserItem } from "./GlobalUserItem";
import WindowManager from "./WindowManager";
import { GAME_KINDID } from "./SceneConst";
import { AudioPlay } from "../External/AudioPlay";
import { PublicDefine } from "./PublicDefine";
import { Game, assetManager, director, game, log, Node, sys, view, ResolutionPolicy, screen } from "cc";

export default class SceneManager {

    private static sceneManager: SceneManager = null;
    private _gameScene: any;

    private runnedSceneArr: string[] = [];
    private waitLayer: Node = null;
    private gameResIDArr: string[] = [];

    public static getInstance(): SceneManager {

        return this.sceneManager ? this.sceneManager : this.sceneManager = new SceneManager();
    }

    public initLoadingFrame(): void {
        // director.addPersistRootNode(null);
    }

    public releaseGameRes(): void {
        while (this.gameResIDArr.length > 0) {
            // var res: string = this.gameResIDArr.shift();
            // log(this.gameResIDArr[0]);
            assetManager.resources.release(this.gameResIDArr.shift())
        }
    }

    public runGameScene(sceneName: string, resDir: string = "", bundle, callback = null) {
        WindowManager.instance.closeWindows();
        ExternalFun.getToastLayer().hide();
        var toScene = function () {
            var self = this;
            self.loadScene(sceneName, callback);
        }.bind(this);
        this.loadResource(bundle, resDir, function () {
            toScene();
        });
    }

    public runScene(sceneName: string, resDir: string = "", isGame: boolean = false, isLoadRes: boolean = false, bundle = null, callback = null, callback2 = null): void {
        //关闭所有已打开的窗口
        WindowManager.instance.closeWindows();
        ExternalFun.getToastLayer().hide();
        log("runScene start", sceneName);
        log("runScene start3", resDir);
        var toScene = function (info = null) {
            var self = this;
            log("runScene start in", sceneName);
            // if(sys.isBrowser){
            //     director.preloadScene(sceneName,(complete, total, item) =>{
            //         var loadingLayer = LoadingLayer.getInstance();
            //         loadingLayer.onStart();
            //         loadingLayer.onProgress(complete, total, "Loading");
            //     },(err)=>{
            //         self.loadScene(sceneName, callback);
            //     });
            // }else{
            //     self.loadScene(sceneName, callback);
            // }

            self.loadScene(sceneName, callback, callback2);
        }.bind(this);
        if (isLoadRes) {
            log("runScene start1");
            this.loadResource(bundle, resDir, function (info = null) {
                log("runScene start2");
                toScene(info);
            });
        } else {
            toScene();
        }
    }

    public loadScene(sceneName, callback = null, callback2 = null) {
        log("[loadScene]1sceneName", sceneName)
        this.runnedSceneArr.push(sceneName);
        director.loadScene(sceneName, function () {
            log("[loadScene]succ sceneName", sceneName)
            game.off(Game.EVENT_HIDE);
            game.off(Game.EVENT_SHOW);
            game.on(Game.EVENT_HIDE, this.onHide, this);
            game.on(Game.EVENT_SHOW, this.onShow, this);
            var loadingLayer = LoadingLayer.getInstance();
            loadingLayer.onComplete();
            if (callback) callback();
        }.bind(this), function(){
            if(callback2)callback2();
        });
    }

    public loadResourceNoLoading(bundle, resDir: string, callBackFuc) {
        bundle.loadDir(resDir,
            (complete, total, item) => {
            },
            (err) => {
                if (err)
                    log(err);
                else {
                    log("loadSceneResource complete1");
                    // loadingLayer.onComplete();

                    if (callBackFuc) callBackFuc();
                    log("loadSceneResource222222 complete");

                }
            });
    }

    public loadResource(bundle, resDir: string, callBackFuc) {
        //var arr = resDir.split(",");
        var loadingLayer = LoadingLayer.getInstance();
        loadingLayer.onStart();
        log("[loadResource] resDir", resDir)
        bundle.loadDir(resDir,
            (complete, total, item) => {
                loadingLayer.onProgress(10 + complete * 0.9, total, "loading");
            },
            (err, dt) => {
                if (err)
                    log(err);
                else {
                    // log("[loadSceneResource] dt", JSON.stringify(dt))
                    log("loadSceneResource complete2");
                    // loadingLayer.onComplete();

                    if (callBackFuc) callBackFuc();
                    log("[loadResource]loadSceneResource222222 complete");

                }
            });
    }

    private onHide(e: any): void {
        //授权不断网
        // if (!GlobalUserItem.isGetAuth) {
        //     //BaseFrame.getInstance().closeSocketWhenGameHide();
        // }
        // deal webView exit
        // ExternalFun.getEventCenter().emit("CLOSE_WEB_GAME")

        GlobalUserItem.outTimeOfGoBackground = new Date().getTime();
        log("hide close");
        // add heart 切换后台不进行重连
        if (GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME) {

            // GameFrameEngine.getInstance().onResetData();
            // slot 不关闭
            // if(GlobalUserItem.gameKindId != 119){
            //     BaseFrame.getInstance().closeSocketWhenGameHide();
            // }
        }

        if (GameFrameEngine.getInstance().getViewFrame() && GameFrameEngine.getInstance().getViewFrame().onHide) {
            GameFrameEngine.getInstance().getViewFrame().onHide();
        }
        AudioPlay.getInstance().pauseMusic();
    }

    private onShow(e: any): void {
        //授权不断网
        // if (!GlobalUserItem.isGetAuth) {
        //     //BaseFrame.getInstance().onReconnect();
        // }
        var lastTime = GlobalUserItem.outTimeOfGoBackground;
        var inTimeOfGoBack = new Date().getTime();
        var sub: string = ((inTimeOfGoBack - lastTime) / 1000).toFixed(1);
        GlobalUserItem.timeOfGoBack = parseFloat(sub);
        log("subTime:", GlobalUserItem.timeOfGoBack);
        if (GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME) {
            // if(GlobalUserItem.timeOfGoBack>=PublicDefine.TIME_BACKGROUND){

            //     // slot 不重连
            //     // if(GlobalUserItem.gameKindId != 119){
            //     //     GameFrameEngine.getInstance().onResetData();
            //     //     BaseFrame.getInstance().onReconnect();
            //     //     SceneManager.getInstance().showWaitLayer(PublicDefine.SHOWWAIT_MAXTIME,0);
            //     // }

            // }else{
            //     if(this.currGameSceneScript&&this.currGameSceneScript.onShow){
            //         this.currGameSceneScript.onShow();
            //     }
            // }

            if (this.currGameSceneScript && this.currGameSceneScript.onShow) {
                this.currGameSceneScript.onShow();
            }
        } else {
            if (this.currGameSceneScript && this.currGameSceneScript.onShow) {
                this.currGameSceneScript.onShow();
            }
        }
        // refresh gold
        ExternalFun.getEventCenter().emit("RELOAD_GOLD")
        // if (GameFrameEngine.getInstance().getViewFrame() && GameFrameEngine.getInstance().getViewFrame().onShow) {
        //     GameFrameEngine.getInstance().getViewFrame().onShow();
        // }
        // maybe use 自己的游戏要打开
        // AudioPlay.getInstance().resumeMusic();
        // resize it

        // ExternalFun.designFit()
        // view.setDesignResolutionSize(1334, 750, ResolutionPolicy.FIXED_HEIGHT)
        ExternalFun.reqFullScreen();
    }

    //loading不加载场景 --林
    public loadSceneResourceNoScene(resDir: string, isGame: boolean = false, callBackFuc: Function = null, thisObj: any = null, pram: any[] = null): void {
        log("[loadSceneResourceNoScene]")
        // var loadingLayer: any;
        // if (isGame) {
        //     //-全部用一个loading-林
        //     // if (GAME_KINDID.FishHW == GameFrameEngine.getInstance()._kindID)
        //     //     loadingLayer = FishHWLoadingLayer.getInstance();
        //     // else
        //     //     loadingLayer = GameLoadingLayer.getInstance();
        //     loadingLayer = LoadingLayer.getInstance();
        //     loadingLayer.onStart();
        // }
        // else{
        //     loadingLayer = LoadingLayer.getInstance();
        // }

        var cnt: number = 0
        assetManager.resources.loadDir(resDir,
            (complete, total, item) => {
                if (isGame) {
                    if (item.id == ExternalFun.defColor || item.id == ExternalFun.defSprite) {
                        log("default res");
                    }
                    else if (this.gameResIDArr.indexOf(item.id) < 0)
                        this.gameResIDArr.push(item.id);
                }

                // loadingLayer.onProgress(20 + complete * 0.8, total, "加载资源");
            },
            (err) => {
                if (err)
                    log(err);
                else {
                    log("loadSceneResource complete3");
                    //complete根据是否token登录动态执行
                    //loadingLayer.onComplete();
                    if (callBackFuc)
                        callBackFuc.apply(thisObj, pram);
                }
            });
    }

    public set currGameSceneScript(gs: any) {
        this._gameScene = gs;
    }

    //获取当前游戏场景绑定的脚本实例
    public get currGameSceneScript(): any {

        log("currGameSceneScript")
        // log("currGameSceneScript",this._gameScene.gameDataManager)
        return this._gameScene;
    }
    //获取当前游戏主要内容节点
    public get currMainContent(): Node {
        return this._gameScene.node.getChildByName("content") as Node;
    }
    //获取当前游戏场景的网络监听实例
    public get gameSocket(): any {
        return this._gameScene.gameSocket;
    }
    //获取当前游戏场景的发送消息实例
    public get sendGameCmd(): any {
        return this._gameScene.sendGameCmd;
    }
    //获取当前游戏场景的游戏数据实例
    public get gameData(): any {
        return this._gameScene.gameData;
    }

    public showWaitLayerWithTime() {
    }
    private timerWaitShow = null;

    public static isGameLoading = false;
    //显示等待界面 time//秒数
    public showWaitLayer(time = 0, type = 1, strcontent: string = "", callback: Function = null): void {
        //if (this.waitLayer) return;
        log("[showWaitLayer] time", time)
        if (!this.waitLayer) {
            // var self = this;
            assetManager.resources.load("cdktc/waitfe", (err) => {
                if (this.waitLayer) return;
                this.waitLayer = ExternalFun.getPrefabNode("cdktc/waitfe");
                // director.addPersistRootNode(this.waitLayer);

                director.getScene().getChildByName("Root2D").insertChild(this.waitLayer, 100)

                this.waitLayer.active = true;
            });
        } else {
            this.waitLayer.active = true;
        }

        if (time > 0) {
            this.clearWaitTimer();
            this.timerWaitShow = setTimeout(function () {
                this.hideWaitLayer();
                LoadingLayer.getInstance().onComplete();
                SceneManager.isGameLoading = false;
                if (callback) callback();
            }.bind(this), time * 1000);
        }
    }

    private clearWaitTimer() {
        if (this.timerWaitShow) {
            clearTimeout(this.timerWaitShow);
            this.timerWaitShow = null;
        }
    }

    //隐藏等待界面
    public hideWaitLayer(): void {
        log("[hideWaitLayer]")
        if (SceneManager.isGameLoading) {
            log("[hideWaitLayer] can not close")
            return
        }
        if (this.waitLayer) {
            // this.waitLayer.removeFromParent();
            // this.waitLayer = null;
            log("[hideWaitLayer] ok")
            this.waitLayer.active = false;
        }

        this.clearWaitTimer();
    }
}
