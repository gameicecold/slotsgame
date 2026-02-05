import { _decorator, Component, Director, director, dragonBones, instantiate, isValid, Label, log, Node, Prefab, sp, Sprite, tween, Tween, UIOpacity, v3, view } from 'cc';
import { CMD_O_GameResult, GameProtocol, OLYMPUS_BUNDLE_NAME } from './OlympusGameConfig';
import { OlympusItem } from './OlympusItem';
import { OlympusHistoryPanel } from './OlympusHistoryPanel';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { OlympusGameSence } from './OlympusGameSence';
const { ccclass, menu, property } = _decorator;

const topOffY = 294;
@ccclass('OlympusRollPanel')
@menu('Game/Olympus/RollPanel')
export class OlympusRollPanel extends Component {
    @property([Node])
    public rollBG: Array<Node> = [];
    @property(Prefab)
    public itemClone: Prefab = null;
    @property(Node)
    public thorNode = null;
    @property([sp.SkeletonData])
    public itemSpines: Array<sp.SkeletonData> = []

    @property(Node)
    public aniNode = null;
    @property(Node)
    public topBGKuang = null;
    @property(Node)
    public coinLayer = null;
    @property(Node)
    public coinClone = null;
    @property(Node)
    public qiuClone = null;
    @property(Node)
    public historyPanelNode: Node = null;

    public LG_PATH_SC = '';
    public LP_PATH_SC = 'LB-Public/';
    public bGameEnd = false;
    public maxRolItemlLen = 21;
    public MAX_COL_NUM = 6;
    public MAX_ROW_NUM = 5;
    public SPECIAL_ICON = 10;
    public sizec = 95;

    public _rollResultData: CMD_O_GameResult = new CMD_O_GameResult();
    public itemData = [];
    public tempValue = [];
    public elementNode: Array<Array<Node>> = [];
    public elementJS: Array<Array<OlympusItem>> = [];
    public thorDB: dragonBones.ArmatureDisplay = null;
    public historyPanel: OlympusHistoryPanel = null;

    onLoad() {
        // this._rollResultData = {};
        this.itemData = [];
        this.tempValue = [];
        this.elementNode = [];
        this.elementJS = [];
        for (let i = 0; i < GameProtocol.MAX_ROW_NUM; ++i) {
            this.elementNode[i] = [];
            this.elementJS[i] = [];
            this.tempValue[i] = [];
            for (let j = 0; j < GameProtocol.MAX_COL_NUM; ++j) {
                this.tempValue[i][j] = this.getRandomValue()
                let item = instantiate(this.itemClone);
                item.position = v3(0, (2 - i) * (this.sizec))
                // item.parent = this.rollBG[j];
                this.rollBG[j].addChild(item)
                item.active = true;
                // test
                // item.name = `elementNode${i}_${j}`
                this.elementNode[i][j] = item;
                this.elementJS[i][j] = this.elementNode[i][j].getComponent(OlympusItem);
                this.elementJS[i][j].setValue(this.tempValue[i][j], this.itemSpines[this.tempValue[i][j]], 0);
            }
        }
        this.thorNode.x = 538 + (view.getVisibleSize().width - 1334) / 2.9;
        this.thorDB = this.thorNode.getComponent(dragonBones.ArmatureDisplay);
        this.historyPanel = this.historyPanelNode.getComponent(OlympusHistoryPanel);
    }

    addLotteryItem(item: any) {
        // var node = new Node('Sprite'); 
        // var sp = node.addComponent(Sprite); 
        // sp.spriteFrame = this.sprite; 
        // node.parent = find('img_history_frame'); 
    }

    showThorAni() {
        this.playEffect('thor')
        this.playEffect('thors')
        this.thorDB.playAnimation('a2', 1);
        this.thorDB.addEventListener(dragonBones.EventObject.COMPLETE, this.onAnimationPlayComplete, this);
    }

    onAnimationPlayComplete(event: any) {
        if (event.type === dragonBones.EventObject.COMPLETE) {
            this.thorDB.removeEventListener(dragonBones.EventObject.COMPLETE, this.onAnimationPlayComplete, this);
            this.thorDB.playAnimation('a1', 0);
        }
    }

    forceStop() {
        for (let i = 0; i < GameProtocol.MAX_COL_NUM; ++i) {
            let rollbg = this.rollBG[i];
            rollbg.active = true;
            // rollbg.stopAllActions(); 
            tween(rollbg).stop()
            rollbg.position = v3(rollbg.position.x, 0);
        }
    }

    isSpecialIcon(val: any) {
        return val == GameProtocol.SPECIAL_ICON;
    }

    getRandomValue() {
        let rand = Math.floor(Math.random() * 100);
        return rand % 10;
    }

    public currentShowIdx = -1;
    public endIdxCnt = 0;
    public _delayEndTime = 0;
    public tempSortIdx = [];
    public needNewIdx = []
    public needAddItem = []

    startRollActions() {
        log("[startRollActions]")
        this.topBGKuang.active = true;
        this.bGameEnd = false;
        this._rollResultData = null;
        this.currentShowIdx = -1;
        this.endIdxCnt = 0;
        this.historyPanel.clearHistory();
        this.historyPanel.setStart();
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                // this.elementNode[i][j].stopAllActions(); 
                Tween.stopAllByTarget(this.elementNode[i][j])
                tween(this.elementNode[i][j])
                    .delay(0.03 * j)
                    // .to(0.2, { y: this.elementNode[i][j].y - 490 }) 
                    .to(.2, { position: v3(this.elementNode[i][j].position.x, this.elementNode[i][j].position.y - 490) })
                    .call(() => {
                        // this.elementNode[i][j].y = (2 - i) * (this.sizec) + 490; 
                        let lPos = v3(this.elementNode[i][j].position.x, (2 - i) * (this.sizec) + 490, 0)
                        this.elementNode[i][j].position = lPos;

                        this.elementJS[i][j].reset();
                        if (i == this.MAX_ROW_NUM - 1 && j == this.MAX_COL_NUM - 1) {
                            this.endIdxCnt = GameProtocol.CELL_COUNT;
                            this._delayEndTime = 0.2;
                        }
                    })
                    .start()
            }
        }
        this.tempSortIdx = [[0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4]];
        this.needNewIdx = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29];
        this.needAddItem = [];
    }

    openPrizes(idx: any) {
        log("[openPrizes] idx", idx)
        if (this.bGameEnd == true || this._rollResultData == null) {
            return;
        }
        this.endIdxCnt = 0;
        this.currentShowIdx = idx;
        this.topBGKuang.active = true;
        let desData = this._rollResultData.m_result_data[idx];
        if (!desData) return;
        let items = this.needAddItem;
        if (idx == 0) {
            items = desData.m_desk_data;
        }
        let hasQiu = false;
        let qiuIdx = [];
        for (let i = 0; i < this.needNewIdx.length; ++i) {
            let idx = this.needNewIdx[i];
            let x = Math.floor(idx / 6);
            let y = idx % 6;
            let multi = 0;
            if (items[i] == GameProtocol.SPECIAL_ICON) {
                hasQiu = true;
                multi = this._rollAddMulti[this.curAddMultiIdx++];
            }
            this.elementJS[x][y].setValue(items[i], this.itemSpines[items[i]], multi);
        }
        let delayT = 0;
        if (hasQiu) {
            delayT = 0.3;
            this.showThorAni();
        }
        if (idx == 0) {
            this.playEffect('luodi');
        }
        for (let i = this.MAX_ROW_NUM - 1; i >= 0; --i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                let k = this.tempSortIdx[j][i];
                let dNode = this.elementNode[k][j];
                let dY = (2 - i) * (this.sizec);
                // log("[openPrizes] pos i,j,k,dy", i, j, k, dY)
                // log("[openPrizes] dY", dY)
                // log("[openPrizes] dNode Name", dNode.name)
                // dNode.stopAllActions();
                // check it
                // Tween.stopAllByTarget(dNode)
                tween(dNode).stop()
                this.elementJS[k][j].showJackpot(delayT, dY);
                let ddY = 0;
                let leiFunc = () => { };
                if ((dNode.position.y - dY) > (this.sizec / 2)) {
                    if (this.elementJS[k][j].getItemValue() == GameProtocol.SPECIAL_ICON && !this.elementJS[k][j].playedAni) {
                        leiFunc = () => {
                            let node = instantiate(this.qiuClone);
                            node.parent = this.coinLayer;
                            node.position = v3(this.rollBG[j].position.x, dY);
                            node.active = true;
                            let iindx = this.elementJS[k][j].getMultiIdx();
                            let ani = node.getComponent(sp.Skeleton);
                            ani.setAnimation(0, 'a' + iindx, false);
                            ani.setCompleteListener(() => {
                                ani.setCompleteListener(null);
                                node.destroy();
                            })
                        };
                    }
                    ddY = 20;
                }
                // this.scheduleOnce(Director.EVENT_END_FRAME, () => {
                tween(dNode)
                    // .call(()=>{
                    //     log("[openPrizes1] dNode.name in action,dY,ddY", dNode.name,dY,ddY)
                    // })
                    .delay(delayT + j * 0.03)
                    .call(() => {
                        leiFunc();
                    })
                    // .delay(1)
                    .to(0.1, { position: v3(dNode.position.x, dY - ddY) }, { easing: 'quartInOut' })
                    // .to(0.1, { position: v3(dNode.position.x, dY-20) }, { easing: 'quartInOut' })
                    .to(0.05, { position: v3(dNode.position.x, dY) })
                    // .call(()=>{
                    //     log("[openPrizes1] dNode.name end action,dY,ddY", dNode.name,dY,ddY)
                    //     dNode.position = v3(dNode.position.x, dY);
                    // })
                    .start()
                // })

            }
        }
        // test
        // return
        if (desData.m_win_score > 0 || desData.m_deposit_lotttery > 0) {
            let desItemPos = [];
            let tempNode = [];
            let hasLei = false;
            for (let i = 0; i < desData.m_item_count.length; ++i) {
                if (desData.m_item_count[i] > 0) {
                    if (desData.m_item_id[i] == GameProtocol.WILD_ICON) {
                        hasLei = true;
                    }
                    desItemPos[i] = [];
                    let minDis = 100000000;
                    let dPos = v3(0);
                    let price = (Math.floor(this._rollResultData.m_chip_size * desData.m_item_times[i] / 100) / 100).toFixed(2);
                    let score = '+' + price;
                    if (desData.m_item_id[i] != GameProtocol.JACKPOT_ICON) {
                        this.scheduleOnce(() => {
                            log("[openPrizes] scheduleOnce")
                            let self = this;
                            tween(self.historyPanel)
                                .delay(1.0)
                                .call(() => {
                                    self.historyPanel.addHistory(self.itemSpines[desData.m_item_id[i]], desData.m_item_count[i], price);
                                })
                                .start()
                        }, 0.4 * i);
                    }
                    for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                        for (let k = 0; k < this.MAX_COL_NUM; ++k) {
                            if (this.elementJS[j][k].checkSame(desData.m_item_id[i])) {
                                let ids = this.disToCenter(this.rollBG[k].position.x, this.elementJS[j][k].getEndY());
                                desItemPos[i].push({ x: this.rollBG[k].position.x, y: this.elementJS[j][k].getEndY(), dis: ids, score: score });
                                if (ids < minDis) {
                                    minDis = ids;
                                    dPos = v3(this.rollBG[k].position.x, this.elementJS[j][k].getEndY());
                                }
                            }
                        }
                    }
                    desItemPos[i].sort((A, B) => {
                        return A.dis - B.dis;
                    });
                    tempNode.push({ x: dPos.x, y: dPos.y, score: score });
                }
            }
            log(desItemPos);
            let dddTmp = [];
            let okk = false;
            for (let i = 0; i < desItemPos[0].length; ++i) {
                dddTmp[0] = desItemPos[0][i];
                okk = true;
                for (let j = 1; j < desItemPos.length; ++j) {
                    for (let k = 0; k < desItemPos[j].length; ++k) {
                        let tmpV = desItemPos[j][k];
                        let nook = false;
                        for (let kk = 0; kk < j; ++kk) {
                            if (this.disTwoPoint(tmpV, dddTmp[kk]) < 9600) {
                                nook = true;
                                break;
                            }
                        }
                        if (!nook) {
                            dddTmp[j] = tmpV;
                            break;
                        } else if (k == desItemPos[j].length - 1) { //全都不符合，并且是最后一个点了 
                            okk = false;
                            break;
                        }
                    }
                }
                if (okk) { break; }
                else if (i == desItemPos[0].length - 1) {
                    log("没有找到合适的点位，使用重叠点位")
                    dddTmp = tempNode;
                }
            }
            log(dddTmp);
            for (let i = 0; i < dddTmp.length; ++i) {
                let tmp = dddTmp[i];
                let node = instantiate(this.coinClone);
                node.parent = this.coinLayer;
                node.name = 'coin';
                node.position = v3(tmp.x, tmp.y);
                node.getComponent(Label).string = tmp.score;
                node.active = false;
            }
            let delTime = 2;
            if (hasLei) {
                delTime = 2.5;
            }
            tween(this.node)
                .delay(0.3 + delayT)
                .call(() => {
                    this.topBGKuang.active = false;
                    this.showPrizes();
                    this.showWinLabel();
                })
                .delay(delTime)
                .call(() => {
                    this.node.parent.getComponent(OlympusGameSence).addGameWinScore(desData.m_win_score);
                    this.resetSortIdx(idx);
                })
                .delay(0.2)
                .call(() => {
                    if (desData.m_deposit_lotttery > 0) {
                        this.node.parent.getComponent(OlympusGameSence).showJackpotWin(desData.m_deposit_lotttery);
                    } else {
                        this.openPrizes(idx + 1);
                    }
                })
                .start()
            return;
        }
        tween(this.node)
            .delay(0.3)
            .call(() => {
                this.topBGKuang.active = false;
                this.bGameEnd = true;
                this.showPrizes(true);
            })
            .delay(0.1)
            .call(() => {
                this.showPrizesEnd();
                this.historyPanel.setEnd();
            })
            .start()
    }

    disTwoPoint(p1: any, p2: any) {
        if (p2.y == p1.y) {
            if ((p1.x - p2.x) * (p1.x - p2.x) == 31329) {
                return 6000;
            }
        }
        return (p1.x - p2.x) * (p1.x - p2.x) + (p1.y - p2.y) * (p1.y - p2.y);
    }

    disToCenter(i: any, j: any) {
        return i * i + j * j//(i-2)*(i-2) + (j-2.5)*(j-2.5); 
    }

    resumeShowPrizes() {
        this.openPrizes(this.currentShowIdx + 1);
    }

    resetSortIdx(pidx: any) {
        log(this.elementJS);
        let temp = [[0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4]];
        let tmpNew = [];
        let tmpNew2 = [];
        this.needAddItem = [];
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            let idx = this.MAX_ROW_NUM - 1;
            for (let j = this.MAX_ROW_NUM - 1; j >= 0; --j) {
                let jdx = this.tempSortIdx[i][j];
                if (this.elementJS[jdx][i]._value >= 0) {
                    temp[i][idx--] = jdx;
                }
            }
            let sY = topOffY;
            for (let j = this.MAX_ROW_NUM - 1; j >= 0; --j) {
                let jdx = this.tempSortIdx[i][j];
                if (this.elementJS[jdx][i]._value < 0) {
                    tmpNew.push(jdx * 6 + i);
                    tmpNew2.push(j * 6 + i);
                    temp[i][idx--] = jdx;
                    // this.elementNode[jdx][i].position.y = sY;
                    this.elementNode[jdx][i].position = v3(this.elementNode[jdx][i].position.x, sY);
                    sY += this.sizec;
                }
            }
        }
        let preData = this._rollResultData.m_result_data[pidx]
        let data1 = preData.m_desk_data;
        let data2 = this._rollResultData.m_result_data[pidx + 1].m_desk_data;
        for (let i = 0; i < preData.m_item_count.length; ++i) {
            if (preData.m_item_count[i] > 0) {
                let iID = preData.m_item_id[i];
                for (let j = 0; j < GameProtocol.CELL_COUNT; ++j) {
                    if (data1[j] == iID) {
                        this.needAddItem.push(data2[j]);
                    }
                }
            }
        }
        this.tempSortIdx = temp;
        tmpNew.sort((A, B) => {
            return A - B;
        });
        this.needNewIdx = tmpNew;
        log(this.tempSortIdx);
        log(this.needNewIdx);
        log(this.needAddItem);
    }

    testPrint() {
        for (let i = 0; i < this.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < this.MAX_COL_NUM; ++j) {
                log(`${i} : ${j} : ${this.elementJS[i][j]._value}`)
            }
        }
    }

    showWinLabel() {
        for (let i = 0; i < this.coinLayer.children.length; ++i) {
            let node: Node = this.coinLayer.children[i];
            if (node && node.name == 'coin') {
                node.active = true;
                node.scale = v3(0);
                node.getComponent(UIOpacity).opacity = 0;
                // node.stopAllActions();
                tween(node).stop()
                let dy = node.position.y + 50;
                tween(node)
                    .to(0.3, { scale: v3(1.1, 1.1, 1.1) })
                    .to(0.8, { position: v3(node.position.x, dy), scale: v3(1, 1, 1) })
                    .call(() => {
                        node.active = false;
                        node.destroy()
                    })
                    .start()

                tween(node.getComponent(UIOpacity))
                    .to(0.3, { opacity: 255 })
                    .to(0.8, { opacity: 150 })
                    .start()
            }
        }
    }

    showPrizes(bEnd = false) {
        let hasRen = false;
        let nowVal = -1;
        for (let i = 0; i < GameProtocol.MAX_ROW_NUM; ++i) {
            for (let j = 0; j < GameProtocol.MAX_COL_NUM; ++j) {
                nowVal = this.elementJS[i][j].getItemValue();
                if (this.elementJS[i][j].showLightAni()) {
                    if (nowVal == GameProtocol.WILD_ICON) {
                        hasRen = true;
                    }
                }
            }
        }
        if (!bEnd) {
            if (hasRen) {
                this.playEffect('leishen');
            } else {
                this.playEffect('ending')
            }
        }
    }

    showPrizesEnd() {
        let delayT = 0.5;
        let gameJS: OlympusGameSence = this.node.parent.getComponent(OlympusGameSence)
        if (this.curAddMultiIdx > 0 && this._rollResultData.m_lottery_size > 0) {
            let idx = 0;
            for (let i = 0; i < this.MAX_COL_NUM; ++i) {
                for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                    if (this.elementJS[j][i].isSpecial()) {
                        gameJS.playAddScoreMulti(this.elementJS[j][i].getMultiLabelNode(idx), this.elementJS[j][i].getMulti(), idx++);
                    } else {
                        this.elementJS[j][i].grayItem();
                    }
                }
            }
            delayT = 1.2 * idx + 1.5;
        } else if (this.curAddMultiIdx > 0) {
            delayT = 1.2;
        }
        tween(this.node)
            .delay(delayT)
            .call(() => {
                gameJS.showGameWinScore();
                this.resetItems();
            })
            .start()
    }

    resetItems() {
        for (let i = 0; i < this.MAX_COL_NUM; ++i) {
            for (let j = 0; j < this.MAX_ROW_NUM; ++j) {
                this.elementJS[j][i].ungrayItem();
            }
        }
    }

    private _rollAddMulti = []
    private curAddMultiIdx = 0;

    setRollDatas(msg: CMD_O_GameResult) {
        this._rollResultData = msg;
        this._rollAddMulti = msg.m_add_multi;
        this.curAddMultiIdx = 0;
        log("[setRollDatas] this._delayEndTime", this._delayEndTime);
        log("[setRollDatas] this.endIdxCnt", this.endIdxCnt);
        if (this._delayEndTime <= 0 && this.endIdxCnt >= GameProtocol.CELL_COUNT) {
            log("openPrizes")
            this.openPrizes(0);
        }
    }

    resetItemsShow() {
        // for (let i = 0; i < GameProtocol.MAX_COL_NUM; ++i) { 
        // for (let j = 0; j < GameProtocol.MAX_ROW_NUM; ++j) { 
        // this.endNodeJS[j][i].showNormal(); 
        // } 
        // } 
    }

    doOthersWithResultData() {
        // let data = this._rollResultData.m_desk_data; 
        // for (let i = 0; i < GameProtocol.MAX_COL_NUM; ++i) { 
        // for (let j = 0; j < GameProtocol.MAX_ROW_NUM; ++j) { 
        // this.endNodeJS[j][i].setValue(data[j][i], this.itemSpines[data[j][i]], 0); 
        // this.endNodeJS[j][i].setCount(this.elementJS[i][j + 17].getCount()); 
        // } 
        // } 
    }

    update(dt: any) {
        if (this._delayEndTime > 0) {
            this._delayEndTime -= dt;
            if (this._delayEndTime <= 0) {
                if (this._rollResultData) {
                    log("openPrizes2")
                    this.openPrizes(0);
                }
            }
        }
    }

    playEffect(effName: string, needStop = false) {
        // if (needStop) 
        // vv.audioMgr.stopAllEffects(); 
        // vv.audioMgr.playSFX(effName); 
        AudioPlay.getInstance().playEffect(`audio/${effName}`, false, OLYMPUS_BUNDLE_NAME);
    }

}
