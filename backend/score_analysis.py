def communication_score(text):

    words=text.split()

    total_words=len(words)

    filler_words=[
    "um",
    "uh",
    "like",
    "actually"
    ]


    found_fillers=[]


    for word in words:

        if word.lower() in filler_words:

            found_fillers.append(word)


    score=100

    score=score-(len(found_fillers)*10)


    if total_words<5:

        score=score-20


    if score<0:

        score=0


    return score,found_fillers