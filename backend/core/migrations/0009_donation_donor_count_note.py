from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [('core', '0008_seed_site_settings')]

    operations = [
        migrations.AddField(
            model_name='donation',
            name='donor_count',
            field=models.PositiveIntegerField(default=1, help_text='Number of donors this record represents (use >1 for a group giving together, e.g. cash collected from a community).'),
        ),
        migrations.AddField(
            model_name='donation',
            name='note',
            field=models.CharField(blank=True, max_length=500, help_text='Internal note, e.g. who collected the cash and when.'),
        ),
        migrations.AlterField(
            model_name='donation',
            name='donor_email',
            field=models.EmailField(blank=True, max_length=254),
        ),
    ]
