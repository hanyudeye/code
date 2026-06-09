
can=3

for i in range(1,10):
    shuzi=input("请输入数字")
    print(shuzi)
    try:
        shuzi_int=int(shuzi)
    except ValueError:
        print("请输入有效数字")
        continue
    if shuzi_int==can:
        print("对啦!真聪明")
        break
    else:
        print("不对哦，要重新猜")


