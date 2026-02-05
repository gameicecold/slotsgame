import { _decorator, Component, instantiate, Node, Prefab, size, Size, v3, screen, log } from 'cc';
import { LBGameBase1 } from '../../Hall/script/Game/LB/LBGameBase1';
import { CrashSocketManager } from './manager/CrashSocketManager';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import SceneManager from '../../../Script/Model/SceneManager';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { CrashEventManager } from './manager/CrashEventManager';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { CMD_CS_StatusPlay, CRASH_EVENT_CONFIG } from './CRASHProto';
const { ccclass, property } = _decorator;

@ccclass('CrashScene')
export class CrashScene extends LBGameBase1 {

    @property(Prefab)
    crashMainPre: Prefab = null;

    @property(Node)
    m_content: Node = null;

    public gameSocketMgr: CrashSocketManager = null;

    // public mAztcGameSpt: AztecGameSence = null;

    private m_lan: Size = size(1624, 750);
    private m_pro: Size = size(750, 1624);

    start() {

    }

    protected onLoad(): void {

        this.gameSocketMgr = CrashSocketManager.instance;

        GameFrameEngine.getInstance().setViewFrame(this)
        SceneManager.getInstance().currGameSceneScript = this;

        let oly = instantiate(this.crashMainPre);
        this.m_content.addChild(oly);
        // this.mAztcGameSpt = oly.getComponent(AztecGameSence);

        GameFrameEngine.getInstance().SendGameOption();

        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
        ExternalFun.reqFullScreen();

        CrashEventManager.instance.registerMsg("CRASH_SHOW_SHOP", this.showShopLayer, this)
    }

    protected onEnable(): void {
        screen.on("window-resize", this.pResize, this)
        screen.on("orientation-change", this.pResize, this)
        screen.on("fullscreen-change", this.pResize, this)
    }

    protected onDisable(): void {
        screen.off("window-resize", this.pResize, this)
        screen.off("orientation-change", this.pResize, this)
        screen.off("fullscreen-change", this.pResize, this)

        CrashSocketManager.releaseSelf();
        CrashEventManager.releaseSelf();
    }

    pResize() {
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
    }

    update(deltaTime: number) {

    }

    onEventUserScore(item: tagMobileUserInfoHead) {
        log("[Crash] onEventUserScore", item)
        CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_UPDATE_SCORE, item)
    }

    // 游戏场景
    onEventGameScene(gameStatus: number, cmdData: any) {
        log("[Crash] onEventGameScene", gameStatus)
        let gConfig:CMD_CS_StatusPlay = new CMD_CS_StatusPlay().read(cmdData);
        log("[CrashScene][onEventGameScene] gConfig", gConfig)
        CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, gConfig);
    }

    
}
