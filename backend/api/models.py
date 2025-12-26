from django.db import models
def generate_unique_code():
    import string
    import random

    length = 6
    characters = string.ascii_uppercase
    while True:
        code = ''.join(random.choices(characters, k=length))
        if not Room.objects.filter(code=code).exists():
            break
    return code

# Create your models here.
class Room(models.Model):
    code = models.CharField(max_length=8, unique=True,default=generate_unique_code)
    host = models.CharField(max_length=50, unique=True)
    guest_can_pause = models.BooleanField(null=False, default=False)
    votes_to_skip = models.IntegerField(null=False, default=1)
    created_at = models.DateTimeField(auto_now_add=True)

