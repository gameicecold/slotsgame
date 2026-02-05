// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { Button, Component, PageView, _decorator, log,Node } from "cc";
const {ccclass, property} = _decorator;

@ccclass("SlotsRuleLayer")
export default class SlotsRuleLayer extends Component {

    @property(Button)
    btn_close: Button = null;

    @property(Node)
    pointList: Node[] = [];

    @property(PageView)
    rulePage: PageView = null;

    start () {
        this.addEvent();
        this.setPointState(0);
        this.rulePage.scrollToPage(0, 0);
    }


    addEvent()
    {
        this.btn_close.node.on("click", this.closeFunc, this)
        this.rulePage.node.on("scroll-ended", this.pageScrollFunc, this);
    }

    closeFunc()
    {
        this.node.active = false;
    }

    pageScrollFunc()
    {
        log("[pageScrollFunc]")
        let nCurrPage = this.rulePage.getCurrentPageIndex();
        this.setPointState(nCurrPage);
    }

    // 设置点的状态
    setPointState(nCurrPage:number)
    {
        for (let i = 0; i < this.pointList.length; i++)
        {
            if (i == nCurrPage)
            {
                this.pointList[i].active = true;
            }else
            {
                this.pointList[i].active = false;
            }    
        }
    }

}
