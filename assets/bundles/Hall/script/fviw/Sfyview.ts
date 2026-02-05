import { _decorator, Component, PageView, Node, instantiate, tween } from 'cc';
const {ccclass, property} = _decorator;

@ccclass('Sfyview')

export class Sfyview extends Component {

    @property(PageView)
    dsfcpage: PageView = null;

    @property(Node)
    pagecl: Node = null;

    // onLoad () {}

    start () {
        this.vidweo();
    }

    private _curIndex = 1;
    vidweo(){
        //计算中心位置
    
        let list = this.dsfcpage.getPages();
        if(list.length <=1){
            return;
        }
        var first = instantiate(list[0]);
        var last = instantiate(list[list.length-1]);
        this.dsfcpage.insertPage(first,list.length);
        this.dsfcpage.insertPage(last,0);
        //中心index的数值
        this._curIndex = 1;
        this.dsfcpage.scrollToPage(this._curIndex,0);
        //注册事件
    
        this.dsfcpage.node.on("scroll-ended", () => {
            this.scorlend();
        })
        this.sartMvAni();
    }

    scorlend(){
        let list = this.dsfcpage.getPages();
        var pageNum = this.dsfcpage.getCurrentPageIndex()
        if(pageNum == 0){
            this._curIndex = list.length-2;
            this.dsfcpage.scrollToPage(list.length-2,0);
        }else if(pageNum == list.length-1){
            this._curIndex = 1;
            this.dsfcpage.scrollToPage(1,0);
        }
        this.sartMvAni();
    }

    sartMvAni(){
        tween(this.dsfcpage.node).stop()
        //this.dsfcpage.node.stopAllActions(); 
        tween(this.dsfcpage.node)
        .repeatForever(
            tween()
            .delay(5)
            .call(()=>{
                if(this.dsfcpage.isScrolling()){
                    tween(this.dsfcpage.node).stop()
                }else{
                    this.movePage();
                }
            })
        )
        .start()
        
        // var seq = sequence(delayTime(5),callFunc(()=>{ 
        //     if(this.dsfcpage.isScrolling()){
        //         this.dsfcpage.node.stopAllActions(); 
        //     }else{
        //         this.movePage();
        //     }
        // },this,null));
        // var repeat = repeatForever(seq); 
        // this.dsfcpage.node.runAction(repeat); 
    }

    movePage(){
        this._curIndex++;
        this.dsfcpage.setCurrentPageIndex(this._curIndex);
    }

    // update (dt) {}
}
