import { _decorator, Component, Prefab, Node, log, tween, v3, instantiate, Label, sp, math, Color, UIRenderer, Tween } from 'cc';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
const { ccclass, property } = _decorator;

@ccclass('OlympusHistoryPanel')
export class OlympusHistoryPanel extends Component {
    @property(Prefab)
    public itemPrefab:Prefab = null;
    @property([Node])
    public items:Array<Node> = [];


    @property
    public initX = 3;
    @property
    public initY = 88;
    @property
    public bottomY = -96;
    @property
    public stepHeight = 46;
    @property
    public maxItemLen = 5;
    @property
    public idxStart = 0;
    @property
    public idxEnd = 0;
    @property
    public lastT = 0;
    @property(Node)
    public upNode:Node = null;
    @property(Node)
    public downNode:Node = null;
    @property
    public end = true;

    onLoad() {
        this.end = true;
    }

    clickDown() {
        log('点击往下', this.end, this.idxStart);
        if (this.end) {
            this.move('down');
        }
    }

    clicUp() {
        log('点击往上', this.end, this.idxStart);
        if (this.end) {
            this.move('up');
        }
    }

    move(type: any) {
        log(type, this.idxStart, this.items);
        if (this.items.length <= this.maxItemLen) {
            return;
        }
        let step = 0;
        if (type == 'down') {
            this.upNode.active = true;
            this.idxStart--
            this.idxEnd--
            step = this.stepHeight
        } else {
            this.downNode.active = true;
            this.idxStart++
            this.idxEnd++
            step = -this.stepHeight;
        }
        for (let i = 0; i < this.items.length; i++) {
            let posY = this.items[i].position.y;
            posY+= step;
            this.items[i].position = v3(this.items[i].position.x, posY)
            if (i < this.idxStart || i >= this.idxEnd) {
                this.items[i].active = false;
            } else {
                this.items[i].active = true;
            }
        }
        if (type == 'down' && this.idxStart == 0) {
            this.downNode.active = false;
        } else if (type == 'up' && this.idxEnd >= this.items.length) {
            this.upNode.active = false;
        }
    }

    doAni(node: Node) {
        let moveY = this.bottomY;
        this.items.forEach(item => {
            // item.stopAllActions();
            tween(item).stop()
        });
        if (this.items.length > this.maxItemLen) {
            this.idxStart++;
            this.downNode.active = true;
            for (let i = 0; i < this.items.length - 1; i++) {
                if (i < this.idxStart) {
                    this.items[i].active = false;
                }
                // this.items[i].y -= this.stepHeight;
                let posY = this.items[i].position.y;
                posY -= this.stepHeight;
                this.items[i].position = v3(this.items[i].position.x, posY);
            }
        } else if (this.items.length < this.maxItemLen) {
            this.bottomY += this.stepHeight;
        }
        tween(node)
            .to(0.3, { position: v3(this.initX, moveY) }, { easing: 'bounceOut' })
            .start()
    }

    addHistory(skeletonData: any, cnt: any, price: any) {
        log("[addHistory]")
        log(skeletonData, cnt, price, this.items.length);
        let now = new Date().getTime();
        let node = instantiate(this.itemPrefab);
        // node.x = 4;
        // node.y = this.initY;
        let posV = v3(4, this.initY);
        node.position = posV;
        // node.parent = this.node;
        this.node.addChild(node);
        let cntNode = node.getChildByName("cnt").getComponent(Label);
        cntNode.string = cnt;
        let priceNode = node.getChildByName("price").getComponent(Label);
        priceNode.string = GlobalUserItem.getCurrentTagStr() + price;
        let imgNode: sp.Skeleton = node.getChildByName("img").getComponent(sp.Skeleton);
        imgNode.skeletonData = skeletonData
        imgNode.getComponent(UIRenderer).color = Color.WHITE;

        imgNode.setAnimation(0, "a1", false);
        this.items.push(node);
        this.idxEnd = this.items.length;
        this.doAni(node);
    }

    clearHistory() {
        this.idxStart = 0;
        this.bottomY = -96;
        let items = this.items;
        items.forEach(item => {
            item.destroy();
        });
        this.items = []
    }

    setStart() {
        this.end = false;
    }

    setEnd() {
        this.end = true;
    }

}
