namespace OnlineEdu.DTO.Dtos.SubscriberDtos
{
    public class CreateSubscriberDto
    {
        public string Email { get; set; }
        public bool IsActive { get; } = false;
    }
}
