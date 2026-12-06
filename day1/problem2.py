with open("input.txt") as f:
    lst = [int(x) for x in f.read().split()]

dct = {}
for num in lst:
    if num not in dct:
        dct[num] = 1
    else:
        dct[num]+=1

top_3 = sorted(dct.items(), key=lambda item: item[1], reverse=False)[:3]
result = 1
for kv_pair in top_3:
    result = result * kv_pair[0]

print(result)

