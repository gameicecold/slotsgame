import { _decorator } from 'cc';

export class ZZRule{

    static bOnlyNumber(str){
        let reg = new RegExp("^[0-9]+$");
        var bsik = reg.test(str);
        return bsik;
    }

    //大小写
    static caseBS(str){
        let reg = new RegExp("^[a-zA-Z]+$");
        var bsik = reg.test(str);
        return bsik;
    }
    //大写
    static caseBig(str){
        let reg = new RegExp("^[A-Z]+$");
        var bsik = reg.test(str);
        return bsik;
    }

    static bNumberCase(str){
        let reg = new RegExp("^[a-zA-Z0-9]+$");
        var bsik = reg.test(str);
        return bsik;
    }
}
