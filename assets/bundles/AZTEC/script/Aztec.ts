import { _decorator, Component, instantiate, log, Node, Prefab, size, Size, v3, screen } from 'cc';
import { AztecSocketManager } from './manager/AztecSocketManager';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import SceneManager from '../../../Script/Model/SceneManager';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { AztecEventManager } from './manager/AztecEventManager';
import { HallHttpDataMgr } from '../../Hall/script/External/HallDataMgr';
import { HttpMgr } from '../../../Script/Net/HttpMgr';
import { SceneConst } from '../../../Script/Model/SceneConst';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { AztecGameSence } from './AztecGameSence';
import { AZTEC_EVENT_CONFIG, CMD_AZ_GameConfig } from './AztecGameProtocol';
import GameTool from '../../../Script/Game/GameTool';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { LBGameBase1 } from '../../Hall/script/Game/LB/LBGameBase1';
const { ccclass, property } = _decorator;

@ccclass('Aztec')
export class Aztec extends LBGameBase1 {

    @property(Node)
    content: Node = null;

    @property(Prefab)
    aztecPre: Prefab = null;

    // @property(Prefab)
    // shopPre: Prefab = null;


    public gameSocketMgr: AztecSocketManager = null;

    public mAztcGameSpt: AztecGameSence = null;

    private m_lan: Size = size(1624, 750);
    private m_pro: Size = size(750, 1624);
    protected onLoad(): void {

        this.gameSocketMgr = AztecSocketManager.instance;

        GameFrameEngine.getInstance().setViewFrame(this)
        SceneManager.getInstance().currGameSceneScript = this;

        let oly = instantiate(this.aztecPre);
        oly.position = v3(0, 0, 0)
        oly.active = true
        this.content.addChild(oly);
        this.mAztcGameSpt = oly.getComponent(AztecGameSence);

        GameFrameEngine.getInstance().SendGameOption();

        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
        ExternalFun.reqFullScreen();

        AztecEventManager.instance.registerMsg("AZTEC_SHOW_SHOP", this.showShopLayer, this)
    }

    public getGameComponent(): AztecGameSence {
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

        AztecSocketManager.releaseSelf();
        AztecEventManager.releaseSelf();
    }

    pResize() {
        ExternalFun.ScreenResize1(this.m_pro, this.m_lan);
    }

    start() {

    }

    update(deltaTime: number) {

    }


    onEventUserScore(item: tagMobileUserInfoHead) {
        log("[Aztec] onEventUserScore", item)
        // AztecEventManager.instance.postMsg(AZTEC_EVENT_CONFIG.EVENT_UPDATE_SCORE, item)
        this.mAztcGameSpt.upPlayerInfo(GameTool.getScoreFmt(item.lScore))
    }

    // 游戏场景
    onEventGameScene(gameStatus: number, cmdData: any) {
        log("[Aztec] onEventGameScene", gameStatus)
        let gConfig:CMD_AZ_GameConfig = new CMD_AZ_GameConfig().read(cmdData);
        log("[onEventGameScene] gConfig", gConfig)

        AztecEventManager.instance.postMsg(AZTEC_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, gConfig);
    }

}


