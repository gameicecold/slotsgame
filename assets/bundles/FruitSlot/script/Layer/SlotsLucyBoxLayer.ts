
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Button, Component, Label, _decorator, sp,Node, v3, tween, UIOpacity } from "cc";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import GameTool from "../../../../Script/Game/GameTool";
import { EventConst, WindowConst } from "../Config/SlotsCMD_GAME";
import { GameDataManager } from "../DataManager/SlotsGameDataManager";
import { GameEventManager } from "../DataManager/SlotsGameEventManager";
import MainLayer from "./SlotsMainLayer";

const {ccclass, property} = _decorator;

@ccclass
export default class LuckyBoxLayer extends Component {

    @property(Node)
    bgNode: Node = null;
    @property(Node)
    boxNode: Node = null;
    @property(Node)
    timesNode: Node = null;
    @property(Node)
    balanceNode: Node = null;

    @property(sp.Skeleton)
    gongxiAni: sp.Skeleton = null;
    @property(Label)
    winGoldTxt: Label = null;

    @property(Button)
    returnGameBtn: Button = null;


    @property(Label)
    residueTimesTxt: Label = null;
    @property(Label)
    bonusTxt: Label = null;

    private mPrizeBox:Array<number> = []; 
    private mGameCount:number = 0;
    private mMain:MainLayer = null;
    private mPrizeGold = 0;
    private mPrizeTime = 0;

    private mBtnBox:Array<Button> = [];
    private mBoxAni:Array<sp.Skeleton> = [];
    private mBoxGold:Array<Label> = [];

    start () {
        this.returnGameBtn.node.on("click", this.returnGameFunc, this);
    }

    public setData(pData:any)
    {
        this.mPrizeBox = pData.prizebox || [];
        this.mGameCount = pData.gamecount;
        this.mMain = pData.main;
        this.mBoxAni = [];
        // 关闭规则界面
        GameEventManager.instance.postMsg(EventConst.HIDE_RULE);
        // 更换背景音乐
        GameEventManager.instance.postMsg(EventConst.PLAY_MUSIC, WindowConst.SOUND_PRIZE_BOX);
        // 刷新ui
        this.refreshUI()
    }

    // 返回游戏
    returnGameFunc()
    {
        let num = this.mMain.getWinNum();
        if (num == 0)
        {
            GameEventManager.instance.postMsg(EventConst.UPDATE_WIN, this.mPrizeGold);
        }
        
        if (GameDataManager.instance.bIsPrizeLucky == true)
        {
            this.mMain.popFreeTimeEffect();
        }else if (GameDataManager.instance.isAutoPlay == true || GameDataManager.instance.nFreeCount > 0 )
        {
            this.mMain.updateGameUI();
            this.mMain.startGame();
            // 更换背景音乐
            if (GameDataManager.instance.nFreeCount > 0 )
            {
                GameEventManager.instance.postMsg(EventConst.PLAY_MUSIC, WindowConst.SOUND_SLOT_FREE_BG);
            } else {
                GameEventManager.instance.postMsg(EventConst.PLAY_MUSIC, WindowConst.SOUND_SLOT_BACKGROUND);
            }
        } else {
            this.mMain.endReset();
            // 更换背景音乐
            GameEventManager.instance.postMsg(EventConst.PLAY_MUSIC, WindowConst.SOUND_SLOT_BACKGROUND);
        }

        this.mMain.mLuckyBoxLayer = null;
        this.node.removeFromParent();
    }

    // 刷新ui
    refreshUI()
    {
        this.mPrizeTime = this.mPrizeBox.length;
        this.mPrizeGold = 0

        this.bgNode.active = true;
        this.boxNode.active = true;
        this.timesNode.active = true;
        this.balanceNode.active = false;
        
        this.residueTimesTxt.string = ""+ this.mPrizeTime;
        this.bonusTxt.string = "0";

        this.mBoxAni = [];
        this.mBtnBox = [];

        for (let i=1; i<=9; i++)
        {
            let btnBox:Node = this.boxNode.getChildByName("btn_box_"+i);
            btnBox.on(Node.EventType.TOUCH_END, this.onButtonBoxClicked, this);
            btnBox["Index"] = i-1;
            let pBtn = btnBox.getComponent(Button);
            pBtn.interactable = true;
            this.mBtnBox.push(pBtn);

            let boxAni = btnBox.getChildByName("ani").getComponent(sp.Skeleton);
            boxAni.setAnimation(0, "1", false);
            this.mBoxAni.push(boxAni);

            let boxGold = btnBox.getChildByName("gold").getComponent(Label);
            boxGold.string = "";
            boxGold.node.active = false;
            this.mBoxGold.push(boxGold);
        }
    }

    onButtonBoxClicked(e: Event)
    {
        if (this.mPrizeTime == 0) return;

        let pBtnNode = e.target;
        let nIndex = pBtnNode["Index"];
        // 禁用该按钮
        this.mBtnBox[nIndex].interactable = false;
        // 播放动画
        this.mBoxAni[nIndex].setAnimation(0, "2", false);
        GameDataManager.playEffect(WindowConst.SOUND_SLOT_GOLDBOX);
        // 获取金币
        let prizeGold = Number(GameTool.getGoldText(this.mPrizeBox[this.mPrizeTime-1]));
        this.mPrizeGold += prizeGold;

        // 显示金币数字
        this.mBoxGold[nIndex].node.active = true;
        this.mBoxGold[nIndex].node.setPosition(v3(-5, -43));
        this.mBoxGold[nIndex].string = "+" + prizeGold; 
        // let act1 = fadeIn(0.5)
        // let act2 = moveTo(0.5,v2(-5,76))

        tween(this.mBoxGold[nIndex].node)
        .to(.5, {position:v3(-5,76,0)})
        .start()

        tween(this.mBoxGold[nIndex].node.getComponent(UIOpacity))
        .to(.5,{opacity:255})
        .start()
        // this.mBoxGold[nIndex].node.runAction(spawn(act1, act2))

        // 显示剩余次数和获得金币
        this.bonusTxt.string = "" + this.mPrizeGold;
        this.mPrizeTime -= 1;
        this.residueTimesTxt.string = "" + this.mPrizeTime;

        if (this.mPrizeTime == 0)
        {
            tween(this.node)
            .delay(1)
            .call(()=>{
                this.bgNode.active = false;
                this.boxNode.active = false;
                this.timesNode.active = false;
                this.balanceNode.active = true;
                

                GameEventManager.instance.postMsg(EventConst.UPDATE_WIN, GameDataManager.instance.tTotalResult.wingold);
                this.mMain.setGoldNum(GameDataManager.instance.nMyGold);
                GameDataManager.playEffect(WindowConst.SOUND_SLOT_GXHD);
                              
                // 播放动画
                this.gongxiAni.setAnimation(0, "animation", false);
                // 金币滚动
                this.winGoldTxt.string = "";
                let cellNum = Number(GameTool.getGoldText(this.mPrizeGold / 15));
                ExternalFun.showScrollScore(this.winGoldTxt.node, this.winGoldTxt, 0, this.mPrizeGold, cellNum, 1, 0.1, false);
            })
            .start()
        }
    }

    display(visible:boolean)
    {
        this.bgNode.active = true;
        this.boxNode.active = true;
        this.timesNode.active = false;
        this.balanceNode.active = false;
        this.node.active = visible;
    }
}
