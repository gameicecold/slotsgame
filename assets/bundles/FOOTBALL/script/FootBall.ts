import { _decorator, Component, instantiate, Node, Prefab, size, Size, screen, log } from 'cc';
import { LBGameBase1 } from '../../Hall/script/Game/LB/LBGameBase1';
import { FootBallSocketManager } from './manager/FootBallSocketManager';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import SceneManager from '../../../Script/Model/SceneManager';
import { FootballGameSence } from './FootballGameSence';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { FootBallEventManager } from './manager/FootBallEventManager';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import GameTool from '../../../Script/Game/GameTool';
import { CMD_FB_GameConfig } from './FootballGameProtocol';
const { ccclass, property } = _decorator;

@ccclass('FootBall')
export class FootBall extends LBGameBase1 {

    @property(Node)
    content: Node = null;

    @property(Prefab)
    FootBallPre: Prefab = null;

    private m_lan: Size = size(1624, 750);
    private m_pro: Size = size(750, 1624);

    public gameSocketMgr = null;
    public mAztcGameSpt:FootballGameSence = null;

    protected onLoad(): void {
        this.gameSocketMgr = FootBallSocketManager.instance;

        GameFrameEngine.getInstance().setViewFrame(this)
        SceneManager.getInstance().currGameSceneScript = this;

        let oly = instantiate(this.FootBallPre);
        this.content.addChild(oly);
        this.mAztcGameSpt = oly.getComponent(FootballGameSence);

        GameFrameEngine.getInstance().SendGameOption();

        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
        ExternalFun.reqFullScreen();

        FootBallEventManager.instance.registerMsg("FOOTBALL_SHOW_SHOP", this.showShopLayer, this)
    }

    public getGameComponent(): FootballGameSence {
        return this.mAztcGameSpt;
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

        FootBallSocketManager.releaseSelf();
        FootBallEventManager.releaseSelf();
    }

    pResize() {
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
    }

    start() {

    }

    update(deltaTime: number) {
        
    }
    onEventUserScore(item: tagMobileUserInfoHead) {
        log("[FootBall] onEventUserScore", item)
        // AztecEventManager.instance.postMsg(AZTEC_EVENT_CONFIG.EVENT_UPDATE_SCORE, item)
        this.mAztcGameSpt.upPlayerInfo(GameTool.getScoreFmt(item.lScore))
    }

    onEventGameScene(gameStatus: number, cmdData: any) {
        log("[FootBall] onEventGameScene", gameStatus)
        let gConfig:CMD_FB_GameConfig = new CMD_FB_GameConfig().read(cmdData);
        log("[onEventGameScene] gConfig", gConfig)

        FootBallEventManager.instance.postMsg("FOOT_BALL_GAME_CONFIG", gConfig);
    }
}


